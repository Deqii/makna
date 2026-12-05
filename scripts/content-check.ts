import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ALL_BACAAN } from '../src/data/index';
import { bacaanSchema, validateBacaanCollection } from '../src/data/schema';
import type { Bacaan } from '../src/types/content';

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
export const LOCK_PATH = resolve(SCRIPT_DIR, 'arabic-lock.json');

export type LockDiff = {
  missing: string[];
  extra: string[];
  changed: string[];
};

export function hashText(text: string): string {
  return createHash('sha256').update(text, 'utf8').digest('hex');
}

export function buildLock(bacaanList: readonly Bacaan[] = ALL_BACAAN): Record<string, string> {
  const lock: Record<string, string> = {};

  for (const bacaan of bacaanList) {
    lock[`${bacaan.slug}/pembuka`] = hashText(bacaan.pembuka);

    for (const varian of bacaan.varian) {
      varian.bagian.forEach((bagian, index) => {
        lock[`${bacaan.slug}/${varian.id}/${index}`] = hashText(bagian.arab);
      });
    }
  }

  return lock;
}

export function compareLock(
  expected: Record<string, string>,
  actual: Record<string, string>,
): LockDiff {
  const missing = Object.keys(expected).filter((key) => !(key in actual));
  const extra = Object.keys(actual).filter((key) => !(key in expected));
  const changed = Object.keys(expected).filter(
    (key) => key in actual && expected[key] !== actual[key],
  );

  return { missing, extra, changed };
}

function validateContent(bacaanList: readonly Bacaan[], strict: boolean): string[] {
  const errors: string[] = [];

  for (const bacaan of bacaanList) {
    const result = bacaanSchema.safeParse(bacaan);
    if (!result.success) {
      for (const issue of result.error.issues) {
        const path = issue.path.length > 0 ? issue.path.join('.') : '(root)';
        errors.push(`${bacaan.slug}: ${path} - ${issue.message}`);
      }
    }
  }

  try {
    validateBacaanCollection(bacaanList);
  } catch (error) {
    errors.push(error instanceof Error ? error.message : String(error));
  }

  if (strict) {
    const unpublished = bacaanList
      .filter((bacaan) => bacaan.status !== 'terbit')
      .map((bacaan) => `${bacaan.slug} (${bacaan.status})`);

    if (unpublished.length > 0) {
      errors.push(`--strict: bacaan belum berstatus 'terbit': ${unpublished.join(', ')}`);
    }
  }

  return errors;
}

function readLock(): Record<string, string> | null {
  if (!existsSync(LOCK_PATH)) {
    return null;
  }

  return JSON.parse(readFileSync(LOCK_PATH, 'utf8')) as Record<string, string>;
}

export function main(argv: readonly string[]): number {
  const updateLock = argv.includes('--update-lock');
  const strict = argv.includes('--strict');
  const list = ALL_BACAAN;

  const errors = validateContent(list, strict);

  if (errors.length > 0) {
    console.error('content:check gagal:');
    for (const error of errors) {
      console.error(`  - ${error}`);
    }
    return 1;
  }

  const currentLock = buildLock(list);

  if (updateLock) {
    writeFileSync(LOCK_PATH, `${JSON.stringify(currentLock, null, 2)}\n`, 'utf8');
    console.log(`content:check: ${LOCK_PATH} diperbarui (${Object.keys(currentLock).length} entri).`);
    return 0;
  }

  const storedLock = readLock();
  if (!storedLock) {
    console.error(`content:check gagal: ${LOCK_PATH} belum ada. Jalankan: npm run content:check -- --update-lock`);
    return 1;
  }

  const diff = compareLock(storedLock, currentLock);
  if (diff.missing.length || diff.extra.length || diff.changed.length) {
    console.error('content:check gagal: teks Arab berubah dari kunci integritas:');
    for (const key of diff.changed) {
      console.error(`  - berubah: ${key}`);
    }
    for (const key of diff.missing) {
      console.error(`  - hilang: ${key}`);
    }
    for (const key of diff.extra) {
      console.error(`  - baru: ${key}`);
    }
    console.error('Bila perubahan memang sah, jalankan: npm run content:check -- --update-lock');
    return 1;
  }

  console.log(`content:check OK (${list.length} bacaan, ${Object.keys(currentLock).length} hash).`);
  return 0;
}

const entryPath = process.argv[1];
const isDirectRun =
  entryPath !== undefined &&
  resolve(entryPath).toLowerCase() === resolve(fileURLToPath(import.meta.url)).toLowerCase();

if (isDirectRun) {
  process.exitCode = main(process.argv.slice(2));
}
