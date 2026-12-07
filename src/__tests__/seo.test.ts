import { describe, expect, it } from 'vitest';
import { getPageMeta } from '../seo';

describe('getPageMeta', () => {
  it('memberi metadata untuk Beranda', () => {
    const meta = getPageMeta('/');

    expect(meta.title).toBe('Makna Sholat: memahami makna bacaan sholat');
    expect(meta.description).toContain('Arab, latin, arti');
    expect(meta.path).toBe('/');
  });

  it('memberi metadata unik untuk halaman Tentang', () => {
    const meta = getPageMeta('/tentang');

    expect(meta.title).toBe('Tentang Makna Sholat');
    expect(meta.description).toBe(
      'Tujuan, sumber, cara membaca latin, dan cara melaporkan koreksi.',
    );
  });

  it('memakai judul dan ringkasan bacaan untuk halaman bacaan', () => {
    const meta = getPageMeta('/bacaan/al-fatihah');

    expect(meta.title).toBe('Al-Fatihah — Makna Sholat');
    expect(meta.description).toBe(
      'Dibaca di setiap rakaat. Tujuh ayat dengan makna masing-masing.',
    );
  });

  it('mengabaikan query dan hash saat menentukan metadata', () => {
    expect(getPageMeta('/bacaan/al-fatihah?x=1#al-fatihah').title).toBe(
      'Al-Fatihah — Makna Sholat',
    );
  });

  it('memberi metadata 404 untuk rute yang tidak dikenal', () => {
    const meta = getPageMeta('/tidak-ada');

    expect(meta.title).toBe('Halaman tidak ditemukan — Makna Sholat');
    expect(meta.description).toContain('tidak tersedia');
  });
});
