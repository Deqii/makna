import type { Bacaan } from '../../types/content';

export const tasyahud: Bacaan = {
  slug: 'tasyahud',
  urutan: 8,
  judul: 'Tasyahud',
  ringkasan: 'Dibaca saat duduk tasyahud awal dan akhir.',
  kapan: 'Dibaca saat duduk tasyahud awal dan akhir.',
  pembuka: 'التَّحِيَّاتُ لِلَّهِ',
  varian: [
    {
      id: 'tasyahud',
      label: 'Tasyahud',
      bagian: [
        {
          arab: 'التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ',
          latin: 'At-taḥiyyātu lillāhi waṣ-ṣalawātu waṭ-ṭayyibāt',
          arti: 'Segala penghormatan, sholawat, dan kebaikan hanya milik Allah.',
          makna:
            'Berisi pengagungan kepada Allah, salam kepada Nabi dan hamba-hamba yang saleh, lalu dua kalimat syahadat.',
        },
      ],
    },
  ],
  status: 'draf',
  diperbarui: '2026-12-05',
};
