import type { Bacaan } from '../../types/content';

export const itidal: Bacaan = {
  slug: 'itidal',
  urutan: 5,
  judul: "I'tidal",
  ringkasan: 'Dibaca saat bangkit dari ruku’. Ada bacaan ringkas dan panjang.',
  kapan: 'Dibaca saat bangkit dari ruku’ menuju berdiri.',
  pembuka: 'سَمِعَ اللَّهُ',
  varian: [
    {
      id: 'sami-allahu',
      label: "Sami'allahu liman hamidah",
      bagian: [
        {
          arab: 'سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ',
          latin: 'Samiʿallāhu liman ḥamidah',
          arti: 'Allah mendengar orang yang memuji-Nya.',
          makna:
            'Kita bangkit dari ruku’ dengan penuh syukur karena Allah mendengar dan menerima pujian kita.',
          catatanFikih: 'Makmum cukup membaca “Rabbanā lakal ḥamd”.',
        },
      ],
    },
  ],
  status: 'draf',
  diperbarui: '2026-12-05',
};
