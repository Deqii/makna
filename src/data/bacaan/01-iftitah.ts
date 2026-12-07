import type { Bacaan } from '../../types/content';

export const iftitah: Bacaan = {
  slug: 'iftitah',
  urutan: 1,
  judul: 'Iftitah',
  ringkasan: 'Doa pembuka setelah takbiratul ihram. Pilih salah satu dari tiga versi yang sahih.',
  kapan: 'Setelah takbiratul ihram, di awal sholat.',
  pembuka: 'اللهُ أَكْبَرُ',
  varian: [
    {
      id: 'allahu-akbar-kabira',
      label: 'Allahu akbar kabira',
      bagian: [
        {
          arab: 'اللهُ أَكْبَرُ كَبِيرًا وَالْحَمْدُ لِلَّهِ كَثِيرًا وَسُبْحَانَ اللهِ بُكْرَةً وَأَصِيلًا',
          latin:
            'Allāhu akbaru kabīran wal-ḥamdu lillāhi katsīran wa subḥānallāhi bukratan wa aṣīlā.',
          arti:
            'Allah Maha Besar dengan sebesar-besarnya, segala puji bagi Allah sebanyak-banyaknya, dan Maha Suci Allah pada pagi dan petang.',
          makna:
            'Pembukaan ini berisi takbir, tahmid, dan tasbih: mengagungkan, memuji, dan menyucikan Allah sepanjang hari, dari pagi sampai petang. Bacaan ini diriwayatkan dari Ibnu Umar dan termasuk iftitah yang diajarkan Nabi ﷺ.',
          rujukan: [{ jenis: 'hadits', teks: 'HR. Muslim no. 601' }],
        },
      ],
    },
    {
      id: 'allahumma-baid-baini',
      label: "Allahumma ba'id baini",
      bagian: [
        {
          arab:
            'اللَّهُمَّ بَاعِدْ بَيْنِي وَبَيْنَ خَطَايَايَ كَمَا بَاعَدْتَ بَيْنَ الْمَشْرِقِ وَالْمَغْرِبِ، اللَّهُمَّ نَقِّنِي مِنَ الْخَطَايَا كَمَا يُنَقَّى الثَّوْبُ الْأَبْيَضُ مِنَ الدَّنَسِ، اللَّهُمَّ اغْسِلْنِي مِنْ خَطَايَايَ بِالثَّلْجِ وَالْمَاءِ وَالْبَرَدِ',
          latin:
            'Allāhumma bāʿid bainī wa baina khaṭāyāya kamā bāʿadta bainal masyriqi wal maghrib. Allāhumma naqqinī minal khaṭāyā kamā yunaqqaṡ ṡaubul abyaḍu minad danas. Allāhumma ighsilnī min khaṭāyāya biṡ-ṡalji wal mā’i wal barad.',
          arti:
            'Ya Allah, jauhkanlah aku dari dosa-dosaku sebagaimana Engkau jauhkan antara timur dan barat. Ya Allah, bersihkanlah aku dari dosa-dosa sebagaimana pakaian putih dibersihkan dari noda. Ya Allah, cucilah dosa-dosaku dengan salju, air, dan embun es.',
          makna:
            'Permohonan ini memakai tiga perumpamaan pembersihan: jarak yang jauh, pakaian putih yang disucikan, dan air yang menyejukkan. Intinya memohon agar dosa terhapus bersih, bukan sekadar tidak terlihat.',
          rujukan: [
            { jenis: 'hadits', teks: 'HR. Bukhari no. 744' },
            { jenis: 'hadits', teks: 'HR. Muslim no. 598' },
          ],
        },
      ],
    },
    {
      id: 'wajjahtu-wajhiya',
      label: 'Wajjahtu wajhiya',
      bagian: [
        {
          arab:
            'وَجَّهْتُ وَجْهِيَ لِلَّذِي فَطَرَ السَّمَاوَاتِ وَالْأَرْضَ حَنِيفًا مُسْلِمًا وَمَا أَنَا مِنَ الْمُشْرِكِينَ، إِنَّ صَلَاتِي وَنُسُكِي وَمَحْيَايَ وَمَمَاتِي لِلَّهِ رَبِّ الْعَالَمِينَ، لَا شَرِيكَ لَهُ وَبِذَلِكَ أُمِرْتُ وَأَنَا مِنَ الْمُسْلِمِينَ',
          latin:
            'Wajjahtu wajhiya lilladzī faṭaras samāwāti wal arḍa ḥanīfan musliman wa mā ana minal musyrikīn. Inna ṣalātī wa nusukī wa maḥyāya wa mamātī lillāhi rabbil ʿālamīn. Lā syarīka lahū wa bidzālika umirtu wa ana minal muslimīn.',
          arti:
            'Aku hadapkan wajahku kepada Dzat yang menciptakan langit dan bumi dengan lurus dan berserah diri, dan aku bukanlah termasuk orang-orang musyrik. Sesungguhnya sholatku, ibadahku, hidupku, dan matiku hanya untuk Allah, Tuhan semesta alam. Tidak ada sekutu bagi-Nya, dan dengan itu aku diperintahkan, dan aku termasuk orang-orang yang berserah diri.',
          makna:
            'Bacaan ini menegaskan arah hidup: seluruh ibadah dan kehidupan diarahkan hanya kepada Allah. Kalimat “hidupku dan matiku” menjadikan setiap aktivitas sebagai bagian dari pengabdian, bukan sekadar ritual di waktu sholat.',
          rujukan: [{ jenis: 'hadits', teks: 'HR. Muslim no. 771' }],
        },
      ],
    },
  ],
  status: 'terbit',
  direviewOleh: 'Menunggu review guru/ustadz',
  diperbarui: '2026-12-08',
};
