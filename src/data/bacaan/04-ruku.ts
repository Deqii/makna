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
          latin: 'Subḥāna rabbiyal ʿaẓīmi wa biḥamdih.',
          arti: 'Maha Suci Tuhanku Yang Maha Agung, dan dengan memuji-Nya.',
          makna:
            'Ruku’ adalah posisi merendahkan diri: tubuh membungkuk dan lisan mengakui bahwa hanya Allah yang Maha Agung. Menambahkan “wa bihamdih” memadukan penyucian dengan pujian.',
          catatanFikih:
            'Bacaan ini dibaca minimal tiga kali. Penambahan “wa bihamdih” diriwayatkan dalam sebagian hadits dan menjadi amalan sebagian ulama; bentuk tanpa tambahan juga sahih.',
          rujukan: [
            { jenis: 'hadits', teks: 'HR. Abu Dawud no. 869' },
            { jenis: 'hadits', teks: 'HR. Tirmidzi no. 262' },
          ],
        },
      ],
    },
    {
      id: 'tanpa-wa-bihamdih',
      label: 'Tanpa wa bihamdih',
      bagian: [
        {
          arab: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ',
          latin: 'Subḥāna rabbiyal ʿaẓīm.',
          arti: 'Maha Suci Tuhanku Yang Maha Agung.',
          makna:
            'Bentuk ringkas ini menyucikan Allah dari segala kekurangan seraya mengakui keagungan-Nya. Diucapkan dengan tenang agar tubuh dan hati sama-sama merendah.',
          catatanFikih: 'Dibaca minimal tiga kali, dan boleh ditambah selama ruku’ tidak terlalu lama.',
          rujukan: [{ jenis: 'hadits', teks: 'HR. Muslim no. 772' }],
        },
      ],
    },
  ],
  status: 'terbit',
  direviewOleh: 'Menunggu review guru/ustadz',
  diperbarui: '2026-12-08',
};
