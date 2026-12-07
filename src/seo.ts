import { getBacaanBySlug } from './data';

export const SITE_NAME = 'Makna Sholat';

function readSiteUrl(): string {
  if (typeof process !== 'undefined' && process.env?.SITE_URL) {
    return process.env.SITE_URL;
  }

  return 'https://maknasholat.vercel.app';
}

export const SITE_URL = readSiteUrl().replace(/\/$/, '');
export const DEFAULT_DESCRIPTION =
  'Arab, latin, arti, dan penjelasan singkat untuk setiap bacaan sholat, dari iftitah sampai salam.';

export type PageMeta = {
  title: string;
  description: string;
  path: string;
};

function stripQueryAndHash(url: string): string {
  return url.split(/[?#]/)[0] ?? '/';
}

export function getPageMeta(url: string): PageMeta {
  const path = stripQueryAndHash(url) || '/';

  if (path === '/') {
    return {
      title: 'Makna Sholat: memahami makna bacaan sholat',
      description: DEFAULT_DESCRIPTION,
      path: '/',
    };
  }

  if (path === '/tentang') {
    return {
      title: 'Tentang Makna Sholat',
      description: 'Tujuan, sumber, cara membaca latin, dan cara melaporkan koreksi.',
      path: '/tentang',
    };
  }

  const bacaanMatch = path.match(/^\/bacaan\/([^/]+)\/?$/);

  if (bacaanMatch) {
    const slug = decodeURIComponent(bacaanMatch[1] ?? '');
    const bacaan = getBacaanBySlug(slug);

    if (bacaan) {
      return {
        title: `${bacaan.judul} — ${SITE_NAME}`,
        description: bacaan.ringkasan,
        path: `/bacaan/${bacaan.slug}`,
      };
    }
  }

  return {
    title: `Halaman tidak ditemukan — ${SITE_NAME}`,
    description:
      'Halaman yang kamu cari tidak tersedia. Kembali ke beranda atau mulai membaca dari Iftitah.',
    path,
  };
}

export function getCanonicalUrl(path: string): string {
  return `${SITE_URL}${path === '/' ? '/' : path}`;
}
