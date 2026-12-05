import type { Bacaan } from '../../types/content';

export const sholawat: Bacaan = {
  slug: 'sholawat',
  urutan: 9,
  judul: 'Sholawat',
  ringkasan: 'Sholawat pada tasyahud akhir.',
  kapan: 'Dibaca setelah tasyahud akhir.',
  pembuka: 'اللَّهُمَّ صَلِّ',
  varian: [
    {
      id: 'ibrahimiyyah',
      label: 'Sholawat Ibrahimiyyah',
      bagian: [
        {
          arab: 'اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ',
          latin: 'Allāhumma ṣalli ʿalā Muḥammad wa ʿalā āli Muḥammad',
          arti: 'Ya Allah, limpahkanlah sholawat kepada Muhammad dan keluarga Muhammad.',
          makna:
            'Doa memuliakan Nabi dan keluarganya, sebagaimana Allah memuliakan Ibrahim dan keluarganya.',
          catatanFikih:
            'Sholawat pada tasyahud akhir termasuk rukun menurut mazhab Syafi’i, sedangkan sebagian mazhab lain menghukuminya sunnah.',
        },
      ],
    },
  ],
  status: 'draf',
  diperbarui: '2026-12-05',
};
