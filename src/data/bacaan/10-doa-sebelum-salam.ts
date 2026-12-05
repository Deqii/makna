import type { Bacaan } from '../../types/content';

export const doaSebelumSalam: Bacaan = {
  slug: 'doa-sebelum-salam',
  urutan: 10,
  judul: 'Doa sebelum salam',
  ringkasan: 'Doa perlindungan, dilanjutkan doa sapu jagat.',
  kapan: 'Dibaca sebelum salam.',
  pembuka: 'أَعُوذُ بِكَ',
  varian: [
    {
      id: 'doa-perlindungan',
      label: 'Doa perlindungan',
      bagian: [
        {
          arab: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ جَهَنَّمَ',
          latin: 'Allāhumma innī aʿūdzu bika min ʿadzābi jahannam',
          arti: 'Ya Allah, aku berlindung kepada-Mu dari azab Jahannam.',
          makna:
            'Memohon perlindungan dari azab Jahannam, azab kubur, fitnah kehidupan dan kematian, serta fitnah Dajjal.',
        },
      ],
    },
  ],
  status: 'draf',
  diperbarui: '2026-12-05',
};
