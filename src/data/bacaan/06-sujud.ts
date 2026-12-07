import type { Bacaan } from '../../types/content';

export const sujud: Bacaan = {
  slug: 'sujud',
  urutan: 6,
  judul: 'Sujud',
  ringkasan: 'Posisi terdekat antara hamba dan Tuhannya; perbanyak doa.',
  kapan: 'Dibaca saat sujud dalam setiap rakaat.',
  pembuka: 'رَبِّيَ الْأَعْلَى',
  varian: [
    {
      id: 'subhana-rabbiyal-ala',
      label: 'Subhana rabbiyal a’la',
      bagian: [
        {
          arab: 'سُبْحَانَ رَبِّيَ الْأَعْلَى وَبِحَمْدِهِ',
          latin: 'Subḥāna rabbiyal aʿlā wa biḥamdih.',
          arti: 'Maha Suci Tuhanku Yang Maha Tinggi, dan dengan memuji-Nya.',
          makna:
            'Kepala, bagian tubuh yang paling mulia, diletakkan di tempat paling rendah, sementara lisan menyebut Allah Yang Maha Tinggi. Sujud melatih kerendahan hati: makin dekat tubuh ke bumi, makin tinggi pengakuan akan keagungan Allah. Dalam sujud, doa dianjurkan diperbanyak karena inilah posisi terdekat seorang hamba dengan Tuhannya.',
          catatanFikih:
            'Bacaan tasbih sujud dibaca minimal tiga kali. Menambahkan “wa bihamdih” mengikuti riwayat sebagian hadits, dan bentuk tanpa tambahan juga sahih.',
          rujukan: [
            { jenis: 'hadits', teks: 'HR. Muslim no. 772' },
            { jenis: 'hadits', teks: 'HR. Abu Dawud no. 869' },
          ],
        },
      ],
    },
  ],
  status: 'terbit',
  direviewOleh: 'Menunggu review guru/ustadz',
  diperbarui: '2026-12-08',
};
