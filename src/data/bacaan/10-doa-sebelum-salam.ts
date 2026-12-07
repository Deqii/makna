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
      id: 'perlindungan-dan-sapu-jagat',
      label: 'Doa perlindungan dan doa sapu jagat',
      bagian: [
        {
          arab:
            'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ وَمِنْ عَذَابِ جَهَنَّمَ وَمِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ وَمِنْ شَرِّ فِتْنَةِ الْمَسِيحِ الدَّجَّالِ',
          latin:
            'Allāhumma innī aʿūdzu bika min ʿadzābil qabri wa min ʿadzābi jahannam wa min fitnatil maḥyā wal mamāti wa min syarri fitnatil masīḥid dajjāl.',
          arti:
            'Ya Allah, aku berlindung kepada-Mu dari azab kubur, dari azab Jahannam, dari fitnah kehidupan dan kematian, dan dari keburukan fitnah Al-Masih Ad-Dajjal.',
          makna:
            'Doa ini memohon perlindungan dari empat hal besar: siksa kubur, siksa neraka, ujian hidup dan kematian, serta fitnah Dajjal. Keempatnya mencakup bahaya setelah mati, bahaya akhirat, dan bahaya selama hidup.',
          catatanFikih:
            'Doa perlindungan empat perkara ini dianjurkan dibaca pada tasyahud akhir sebelum salam. Sebagian ulama menganjurkan menambah doa lain yang diajarkan Nabi ﷺ.',
          rujukan: [{ jenis: 'hadits', teks: 'HR. Muslim no. 588' }],
        },
        {
          arab: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
          latin:
            'Rabbanā ātinā fid dunyā ḥasanatan wa fil ākhirati ḥasanatan wa qinā ʿadzāban nār.',
          arti:
            'Wahai Tuhan kami, berilah kami kebaikan di dunia dan kebaikan di akhirat, dan lindungilah kami dari azab neraka.',
          makna:
            'Doa sapu jagat ini memadukan permohonan dunia dan akhirat dalam satu kalimat. Kebaikan dunia tidak diartikan sempit sebagai harta, melainkan mencakup kesehatan, keluarga, ilmu, dan amal saleh; kebaikan akhirat adalah surga dan ridha Allah.',
          rujukan: [{ jenis: 'quran', teks: 'QS. Al-Baqarah: 201' }],
        },
      ],
    },
  ],
  status: 'terbit',
  direviewOleh: 'Menunggu review guru/ustadz',
  diperbarui: '2026-12-08',
};
