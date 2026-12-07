import { describe, expect, it } from 'vitest';
import { renderRoute } from '../entry-server';

describe('renderRoute', () => {
  it('merender Beranda lengkap dengan judul dan deskripsi', () => {
    const result = renderRoute('/');

    expect(result.title).toBe('Makna Sholat: memahami makna bacaan sholat');
    expect(result.description).toContain('Arab, latin, arti');
    expect(result.html).toContain('Pahami setiap bacaan sholat');
  });

  it('merender TentangPage', () => {
    const result = renderRoute('/tentang');

    expect(result.title).toBe('Tentang Makna Sholat');
    expect(result.html).toContain('Tentang Makna Sholat');
    expect(result.html).toContain('اقْرَأْ');
  });

  it('merender teks Arab, latin, arti, dan tautan navigasi pada bacaan', () => {
    const result = renderRoute('/bacaan/al-fatihah');

    expect(result.title).toBe('Al-Fatihah — Makna Sholat');
    expect(result.html).toContain('بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ');
    expect(result.html).toContain('Bismillāhir raḥmānir raḥīm.');
    expect(result.html).toContain('Dengan nama Allah Yang Maha Pengasih lagi Maha Penyayang.');
    expect(result.html).toContain('href="/bacaan/iftitah"');
  });

  it('merender NotFoundPage untuk rute yang tidak dikenal', () => {
    const result = renderRoute('/tidak-ada');

    expect(result.title).toBe('Halaman tidak ditemukan — Makna Sholat');
    expect(result.html).toContain('Halaman tidak ditemukan');
  });
});
