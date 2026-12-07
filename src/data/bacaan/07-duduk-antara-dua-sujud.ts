import type { Bacaan } from '../../types/content';

export const dudukAntaraDuaSujud: Bacaan = {
  slug: 'duduk-antara-dua-sujud',
  urutan: 7,
  judul: 'Duduk di antara dua sujud',
  ringkasan: 'Tersedia versi lengkap yang memohon ampunan, rahmat, dan hidayah.',
  kapan: 'Dibaca saat duduk di antara dua sujud.',
  pembuka: 'رَبِّ اغْفِرْ لِي',
  varian: [
    {
      id: 'lengkap',
      label: 'Lengkap',
      bagian: [
        {
          arab:
            'رَبِّ اغْفِرْ لِي وَارْحَمْنِي وَاجْبُرْنِي وَارْفَعْنِي وَارْزُقْنِي وَاهْدِنِي وَعَافِنِي وَاعْفُ عَنِّي',
          latin:
            'Rabbighfir lī warḥamnī wajburnī warfaʿnī warzuqnī wahdinī wa ʿāfinī waʿfu ʿannī.',
          arti:
            'Ya Tuhanku, ampunilah aku, rahmatilah aku, perbaikilah keadaanku, angkatlah derajatku, berilah aku rezeki, tunjukilah aku, sehatkanlah aku, dan maafkanlah aku.',
          makna:
            'Doa lengkap ini merangkum kebutuhan pokok seorang hamba: ampunan, rahmat, perbaikan keadaan, kemuliaan, rezeki, hidayah, kesehatan, dan maaf. Duduk yang singkat diisi dengan permohonan yang luas.',
          catatanFikih:
            'Versi lengkap ini diriwayatkan dari Ibnu Abbas. Sebagian ulama membacanya penuh, sebagian memilih bentuk ringkas, dan keduanya memiliki dasar.',
          rujukan: [
            { jenis: 'hadits', teks: 'HR. Abu Dawud no. 850' },
            { jenis: 'hadits', teks: 'HR. Tirmidzi no. 284' },
          ],
        },
      ],
    },
    {
      id: 'ringkas',
      label: 'Ringkas',
      bagian: [
        {
          arab: 'رَبِّ اغْفِرْ لِي',
          latin: 'Rabbighfir lī.',
          arti: 'Ya Tuhanku, ampunilah aku.',
          makna:
            'Bentuk ringkas ini memilih inti doa, yaitu permohonan ampunan. Meski singkat, ia dapat diulang selama duduk sehingga hati tetap hadir.',
          rujukan: [
            { jenis: 'hadits', teks: 'HR. Abu Dawud no. 850' },
            { jenis: 'hadits', teks: 'HR. Tirmidzi no. 284' },
          ],
        },
      ],
    },
  ],
  status: 'terbit',
  direviewOleh: 'Menunggu review guru/ustadz',
  diperbarui: '2026-12-08',
};
