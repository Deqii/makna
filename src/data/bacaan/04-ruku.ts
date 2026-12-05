import type { Bacaan } from '../../types/content';

export const ruku: Bacaan = {
  slug: 'ruku',
  urutan: 4,
  judul: "Ruku'",
  ringkasan: 'Dengan atau tanpa “wa bihamdih”.',
  kapan: 'Dibaca saat ruku’ dalam setiap rakaat.',
  pembuka: 'رَبِّيَ الْعَظِيمِ',
  varian: [
    {
      id: 'wa-bihamdih',
      label: 'Dengan wa bihamdih',
      bagian: [
        {
          arab: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ وَبِحَمْدِهِ',
          latin: 'Subḥāna rabbiyal ʿaẓīmi wa biḥamdih',
          arti: 'Maha Suci Tuhanku Yang Maha Agung, dan dengan memuji-Nya.',
          makna:
            'Ruku’ adalah posisi merendahkan diri: tubuh membungkuk dan lisan mengakui bahwa hanya Allah yang Maha Agung.',
        },
      ],
    },
  ],
  status: 'draf',
  diperbarui: '2026-12-05',
};
