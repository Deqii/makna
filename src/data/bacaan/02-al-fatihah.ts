import type { Bacaan } from '../../types/content';

export const alFatihah: Bacaan = {
  slug: 'al-fatihah',
  urutan: 2,
  judul: 'Al-Fatihah',
  ringkasan: 'Dibaca di setiap rakaat. Tujuh ayat dengan makna masing-masing.',
  kapan: 'Dibaca di setiap rakaat setelah iftitah.',
  pembuka: 'الْحَمْدُ لِلَّهِ',
  varian: [
    {
      id: 'al-fatihah',
      label: 'Al-Fatihah',
      bagian: [
        {
          label: 'Ayat 1',
          nomor: 1,
          arab: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
          latin: 'Bismillāhir raḥmānir raḥīm.',
          arti: 'Dengan nama Allah Yang Maha Pengasih lagi Maha Penyayang.',
          makna:
            'Kita memulai segalanya dengan menyebut nama Allah, memohon pertolongan dan keberkahan-Nya. Ar-Rahman menunjukkan kasih sayang yang luas bagi seluruh makhluk di dunia, Ar-Rahim kasih sayang khusus bagi orang beriman.',
          catatanFikih:
            'Mazhab Syafi’i menghitung basmalah sebagai ayat pertama Al-Fatihah, sehingga penomoran ayat bisa berbeda antar mushaf.',
          rujukan: [{ jenis: 'quran', teks: 'QS. Al-Fatihah: 1' }],
        },
        {
          label: 'Ayat 2',
          nomor: 2,
          arab: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
          latin: 'Al-ḥamdu lillāhi rabbil ʿālamīn.',
          arti: 'Segala puji bagi Allah, Tuhan semesta alam.',
          makna:
            'Al-hamd adalah pujian yang disertai cinta dan pengagungan. Semua pujian pada hakikatnya kembali kepada Allah, sumber segala nikmat. Rabb berarti Pencipta, Pemilik, Pengatur, dan Pemelihara.',
          rujukan: [{ jenis: 'quran', teks: 'QS. Al-Fatihah: 2' }],
        },
        {
          label: 'Ayat 3',
          nomor: 3,
          arab: 'الرَّحْمَٰنِ الرَّحِيمِ',
          latin: 'Ar-raḥmānir raḥīm.',
          arti: 'Maha Pengasih lagi Maha Penyayang.',
          makna:
            'Setelah menyebut Allah sebagai Tuhan semesta alam yang Maha Kuasa, ayat ini mengingatkan bahwa kekuasaan-Nya dibarengi kasih sayang. Pengulangan sifat ini menumbuhkan harapan dan rasa dekat kepada-Nya.',
          rujukan: [{ jenis: 'quran', teks: 'QS. Al-Fatihah: 3' }],
        },
        {
          label: 'Ayat 4',
          nomor: 4,
          arab: 'مَالِكِ يَوْمِ الدِّينِ',
          latin: 'Māliki yawmid dīn.',
          arti: 'Penguasa hari pembalasan.',
          makna:
            'Yaumud din adalah hari kiamat, saat setiap amal dihisab dan dibalas. Ayat ini menyeimbangkan harapan dengan rasa takut dan tanggung jawab.',
          catatanFikih: 'Ada dua qiraat yang sahih: Māliki (Pemilik) dan Maliki (Raja).',
          rujukan: [{ jenis: 'quran', teks: 'QS. Al-Fatihah: 4' }],
        },
        {
          label: 'Ayat 5',
          nomor: 5,
          arab: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ',
          latin: 'Iyyāka naʿbudu wa iyyāka nastaʿīn.',
          arti:
            'Hanya kepada Engkaulah kami menyembah, dan hanya kepada Engkaulah kami memohon pertolongan.',
          makna:
            'Titik balik Al-Fatihah. Sampai ayat 4 kita memuji Allah, di sini kita berbicara langsung kepada-Nya. Susunan “hanya Engkau” berarti pengkhususan: ibadah dan permohonan pertolongan hanya untuk Allah.',
          rujukan: [{ jenis: 'quran', teks: 'QS. Al-Fatihah: 5' }],
        },
        {
          label: 'Ayat 6',
          nomor: 6,
          arab: 'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ',
          latin: 'Ihdinaṣ ṣirāṭal mustaqīm.',
          arti: 'Tunjukilah kami jalan yang lurus.',
          makna:
            'Yang diminta bukan harta atau jabatan, melainkan hidayah, kebutuhan terbesar manusia. Kata “kami” menunjukkan doa ini bersifat kolektif.',
          rujukan: [{ jenis: 'quran', teks: 'QS. Al-Fatihah: 6' }],
        },
        {
          label: 'Ayat 7',
          nomor: 7,
          arab: 'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
          latin: 'Ṣirāṭal ladzīna anʿamta ʿalaihim, ghairil maghḍūbi ʿalaihim wa laḍ ḍāllīn.',
          arti:
            '(Yaitu) jalan orang-orang yang telah Engkau beri nikmat, bukan jalan mereka yang dimurkai, dan bukan pula jalan mereka yang sesat.',
          makna:
            'Ayat ini menjelaskan seperti apa jalan yang lurus itu, lalu memohon dijauhkan dari dua penyimpangan: ilmu tanpa amal dan amal tanpa ilmu.',
          rujukan: [{ jenis: 'quran', teks: 'QS. Al-Fatihah: 7' }],
        },
        {
          label: 'Aamiin',
          arab: 'آمِين',
          latin: 'Āmīn.',
          arti: 'Ya Allah, kabulkanlah.',
          makna:
            'Aamiin diucapkan setelah selesai membaca Al-Fatihah sebagai permohonan agar doa yang baru dipanjatkan dikabulkan. Dianjurkan mengucapkannya dengan suara lembut, baik saat sholat sendiri maupun berjamaah.',
          catatanFikih:
            'Aamiin bukan bagian dari ayat Al-Fatihah, melainkan doa penutup bacaan surah ini. Mazhab Syafi’i menghitung basmalah sebagai ayat pertama, sehingga jumlah ayat Al-Fatihah menjadi tujuh.',
          rujukan: [
            { jenis: 'hadits', teks: 'HR. Bukhari no. 780' },
            { jenis: 'hadits', teks: 'HR. Muslim no. 409' },
          ],
        },
      ],
    },
  ],
  status: 'terbit',
  direviewOleh: 'Menunggu review guru/ustadz',
  diperbarui: '2026-12-08',
};
