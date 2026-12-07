import type { Bacaan } from '../../types/content';

export const itidal: Bacaan = {
  slug: 'itidal',
  urutan: 5,
  judul: "I'tidal",
  ringkasan: 'Dibaca saat bangkit dari ruku’. Ada bacaan ringkas dan panjang.',
  kapan: 'Dibaca saat bangkit dari ruku’ menuju berdiri.',
  pembuka: 'سَمِعَ اللَّهُ',
  varian: [
    {
      id: 'ringkas',
      label: 'Ringkas',
      bagian: [
        {
          arab: 'سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ',
          latin: 'Samiʿallāhu liman ḥamidah.',
          arti: 'Allah mendengar orang yang memuji-Nya.',
          makna:
            'Saat bangkit dari ruku’, kita mengakui bahwa Allah mendengar dan menerima pujian hamba-Nya. Kalimat ini diucapkan sebagai penyambung antara merendah dan berdiri tegak.',
          catatanFikih:
            'Menurut jumhur ulama, imam membaca “Samiʿallāhu liman ḥamidah”, lalu imam dan makmum sama-sama membaca “Rabbanā lakal ḥamd”. Mazhab Syafi’i membacanya saat bangkit dan berdiri.',
          rujukan: [
            { jenis: 'hadits', teks: 'HR. Bukhari no. 796' },
            { jenis: 'hadits', teks: 'HR. Muslim no. 392' },
          ],
        },
        {
          arab: 'رَبَّنَا لَكَ الْحَمْدُ',
          latin: 'Rabbanā lakal ḥamd.',
          arti: 'Wahai Tuhan kami, segala puji bagi-Mu.',
          makna:
            'Bentuk ringkas ini cukup memuat pujian inti. Meski singkat, ia menegaskan bahwa seluruh pujian hanya layak diberikan kepada Allah.',
          rujukan: [
            { jenis: 'hadits', teks: 'HR. Bukhari no. 796' },
            { jenis: 'hadits', teks: 'HR. Muslim no. 392' },
          ],
        },
      ],
    },
    {
      id: 'panjang',
      label: 'Panjang',
      bagian: [
        {
          arab: 'سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ',
          latin: 'Samiʿallāhu liman ḥamidah.',
          arti: 'Allah mendengar orang yang memuji-Nya.',
          makna:
            'Kalimat ini menandai perpindahan dari ruku’ ke i’tidal. Allah mendengar pujian, sehingga hamba berbangkit dengan harapan dan syukur.',
          rujukan: [{ jenis: 'hadits', teks: 'HR. Muslim no. 476' }],
        },
        {
          arab: 'رَبَّنَا لَكَ الْحَمْدُ مِلْءُ السَّمَاوَاتِ وَمِلْءُ الْأَرْضِ وَمِلْءُ مَا شِئْتَ مِنْ شَيْءٍ بَعْدُ',
          latin:
            'Rabbanā lakal ḥamdu mil’us samāwāti wa mil’ul arḍi wa mil’u mā syi’ta min syai’in baʿd.',
          arti:
            'Wahai Tuhan kami, segala puji bagi-Mu sepenuh langit, sepenuh bumi, dan sepenuh apa yang Engkau kehendaki setelah itu.',
          makna:
            'Bentuk panjang ini menggambarkan luasnya pujian yang tidak terbatas ruang. Langit dan bumi dipakai sebagai perumpamaan keluasan, lalu ditutup dengan “apa yang Engkau kehendaki” agar pujian melampaui keduanya.',
          rujukan: [{ jenis: 'hadits', teks: 'HR. Muslim no. 476' }],
        },
      ],
    },
  ],
  status: 'terbit',
  direviewOleh: 'Menunggu review guru/ustadz',
  diperbarui: '2026-12-08',
};
