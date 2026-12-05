import { z } from 'zod';
import type { Bacaan } from '../types/content';

export const rujukanSchema = z.object({
  jenis: z.enum(['quran', 'hadits', 'kitab', 'lainnya']),
  teks: z.string().min(1, 'teks rujukan wajib diisi'),
  url: z.string().url('url rujukan tidak valid').optional(),
});

export const bagianSchema = z.object({
  label: z.string().min(1).optional(),
  nomor: z.number().int().positive().optional(),
  arab: z.string().min(1, 'teks Arab wajib diisi'),
  latin: z.string().min(1, 'teks latin wajib diisi'),
  arti: z.string().min(1, 'arti wajib diisi'),
  makna: z.string().optional(),
  catatanFikih: z.string().optional(),
  rujukan: z.array(rujukanSchema).optional(),
});

export const varianSchema = z.object({
  id: z.string().min(1, 'id varian wajib diisi'),
  label: z.string().min(1, 'label varian wajib diisi'),
  bagian: z.array(bagianSchema).min(1, 'varian minimal punya 1 bagian'),
});

export const contentStatusSchema = z.enum(['draf', 'diverifikasi', 'direview', 'terbit']);

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

export const bacaanSchema = z
  .object({
    slug: z.string().regex(SLUG_PATTERN, 'slug harus kebab-case lowercase'),
    urutan: z.number().int('urutan harus bilangan bulat').min(1, 'urutan minimal 1'),
    judul: z.string().min(1, 'judul wajib diisi'),
    ringkasan: z.string().min(1, 'ringkasan wajib diisi'),
    kapan: z.string().min(1, 'kapan wajib diisi'),
    pembuka: z.string().min(1, 'pembuka wajib diisi'),
    varian: z.array(varianSchema).min(1, 'bacaan minimal punya 1 varian'),
    status: contentStatusSchema,
    direviewOleh: z.string().optional(),
    diperbarui: z.string().regex(DATE_PATTERN, 'diperbarui harus berformat YYYY-MM-DD'),
  })
  .superRefine((bacaan, ctx) => {
    if (bacaan.status !== 'terbit') {
      return;
    }

    if (!bacaan.direviewOleh || bacaan.direviewOleh.trim() === '') {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['direviewOleh'],
        message: 'bacaan terbit wajib memiliki direviewOleh',
      });
    }

    bacaan.varian.forEach((varian, varianIndex) => {
      varian.bagian.forEach((bagian, bagianIndex) => {
        if (!bagian.rujukan || bagian.rujukan.length === 0) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ['varian', varianIndex, 'bagian', bagianIndex, 'rujukan'],
            message: 'setiap bagian bacaan terbit wajib memiliki minimal 1 rujukan',
          });
        }
      });
    });
  });

export function validateBacaanCollection(items: readonly Bacaan[]): void {
  const seenUrutan = new Set<number>();
  const seenSlug = new Set<string>();

  for (const item of items) {
    if (seenUrutan.has(item.urutan)) {
      throw new Error(`urutan duplikat: ${item.urutan}`);
    }
    seenUrutan.add(item.urutan);

    if (seenSlug.has(item.slug)) {
      throw new Error(`slug duplikat: ${item.slug}`);
    }
    seenSlug.add(item.slug);

    const seenVarianId = new Set<string>();
    for (const varian of item.varian) {
      if (seenVarianId.has(varian.id)) {
        throw new Error(`varian.id duplikat pada bacaan "${item.slug}": ${varian.id}`);
      }
      seenVarianId.add(varian.id);
    }
  }

  const sortedUrutan = [...seenUrutan].sort((a, b) => a - b);
  sortedUrutan.forEach((value, index) => {
    if (value !== index + 1) {
      throw new Error(`urutan harus berurutan 1..N tanpa celah; ditemukan urutan ${value} pada posisi ke-${index + 1}`);
    }
  });
}
