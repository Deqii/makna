import type { Bacaan } from '../../types/content';

export const salam: Bacaan = {
  slug: 'salam',
  urutan: 11,
  judul: 'Salam',
  ringkasan: 'Dua kali, ke kanan lalu ke kiri.',
  kapan: 'Dibaca di akhir sholat, dua kali ke kanan lalu ke kiri.',
  pembuka: 'السَّلَامُ عَلَيْكُمْ',
  varian: [
    {
      id: 'salam',
      label: 'Salam',
      bagian: [
        {
          arab: 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ',
          latin: 'As-salāmu ʿalaykum wa raḥmatullāh',
          arti: 'Semoga keselamatan dan rahmat Allah tercurah kepada kalian.',
          makna:
            'Salam menutup sholat dengan doa keselamatan bagi sesama, setelah berdialog dengan Allah.',
        },
      ],
    },
  ],
  status: 'draf',
  diperbarui: '2026-12-05',
};
