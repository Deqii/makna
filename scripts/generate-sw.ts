import { createHash } from 'node:crypto';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { generateSW } from 'workbox-build';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(projectRoot, 'dist');

async function collectNestedIndexFiles(dir: string, base = ''): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const files: string[] = [];

  for (const entry of entries) {
    const relativePath = base ? `${base}/${entry.name}` : entry.name;

    if (entry.isDirectory()) {
      files.push(...(await collectNestedIndexFiles(path.join(dir, entry.name), relativePath)));
    } else if (entry.name === 'index.html' && base) {
      files.push(relativePath);
    }
  }

  return files;
}

const nestedIndexFiles = await collectNestedIndexFiles(distDir);

const additionalManifestEntries = await Promise.all(
  nestedIndexFiles.map(async (relativePath) => {
    const absolutePath = path.join(distDir, relativePath);
    const contents = await readFile(absolutePath);
    const revision = createHash('sha256').update(contents).digest('hex').slice(0, 16);
    const cleanUrl = `/${path.posix.dirname(relativePath)}`;

    return { url: cleanUrl, revision };
  }),
);

const { count, size, warnings } = await generateSW({
  swDest: path.join(distDir, 'sw.js'),
  globDirectory: distDir,
  globPatterns: ['**/*.{js,css,html,svg,png,ico,webmanifest,woff,woff2,txt}'],
  globIgnores: ['sw.js'],
  additionalManifestEntries,
  navigateFallback: '/index.html',
  navigateFallbackDenylist: [/^\/sw\.js$/],
  cleanupOutdatedCaches: true,
  clientsClaim: true,
  skipWaiting: true,
  maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
});

for (const warning of warnings) {
  console.warn(warning);
}

console.log(`PWA: ${count} berkas di-precache (${(size / 1024).toFixed(1)} KiB) ke dist/sw.js.`);
