import type { Bacaan } from '../../types/content';

export const suratPendek: Bacaan = {
  slug: 'surat-pendek',
  urutan: 3,
  judul: 'Surat pendek',
  ringkasan: 'Surat pendek setelah Al-Fatihah pada dua rakaat pertama.',
  kapan: 'Dibaca setelah Al-Fatihah pada dua rakaat pertama.',
  pembuka: 'قُلْ هُوَ اللَّهُ',
  varian: [
    {
      id: 'al-ikhlas',
      label: 'Al-Ikhlas',
      bagian: [
        {
          arab: 'قُلْ هُوَ اللَّهُ أَحَدٌ',
          latin: 'Qul huwallāhu aḥad',
          arti: 'Katakanlah, Dialah Allah Yang Maha Esa.',
          makna:
            'Al-Ikhlas menegaskan tauhid secara ringkas. Ash-Shamad berarti tempat semua makhluk bergantung, sedangkan Dia tidak bergantung pada siapa pun.',
        },
      ],
    },
  ],
  status: 'draf',
  diperbarui: '2026-12-05',
};
