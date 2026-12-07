import type { Bacaan } from '../../types/content';

export const suratPendek: Bacaan = {
  slug: 'surat-pendek',
  urutan: 3,
  judul: 'Surat pendek',
  ringkasan: 'Surat pendek setelah Al-Fatihah pada dua rakaat pertama.',
  kapan: 'Dibaca setelah Al-Fatihah pada dua rakaat pertama.',
  pembuka: 'قُلْ هُوَ اللَّهُ',
  varian: [
    {
      id: 'al-ikhlas',
      label: 'Al-Ikhlas',
      bagian: [
        {
          label: 'Ayat 1',
          nomor: 1,
          arab: 'قُلْ هُوَ اللَّهُ أَحَدٌ',
          latin: 'Qul huwallāhu aḥad.',
          arti: 'Katakanlah, Dialah Allah Yang Maha Esa.',
          makna:
            'Al-Ikhlas menegaskan tauhid secara ringkas: Allah itu satu, tidak terbagi, dan tidak ada yang menyerupai-Nya.',
          rujukan: [{ jenis: 'quran', teks: 'QS. Al-Ikhlas: 1' }],
        },
        {
          label: 'Ayat 2',
          nomor: 2,
          arab: 'اللَّهُ الصَّمَدُ',
          latin: 'Allāhuṣ ṣamad.',
          arti: 'Allah Yang menjadi tumpuan segala sesuatu.',
          makna:
            'Ash-Shamad berarti tempat semua makhluk bergantung dan menuju dalam kebutuhan mereka, sedangkan Dia tidak bergantung pada siapa pun.',
          rujukan: [{ jenis: 'quran', teks: 'QS. Al-Ikhlas: 2' }],
        },
        {
          label: 'Ayat 3',
          nomor: 3,
          arab: 'لَمْ يَلِدْ وَلَمْ يُولَدْ',
          latin: 'Lam yalid wa lam yūlad.',
          arti: 'Dia tidak melahirkan dan tidak dilahirkan.',
          makna:
            'Allah bersih dari hubungan keturunan. Dia tidak beranak dan tidak diperanakkan, berbeda dari seluruh makhluk yang memiliki asal-usul.',
          rujukan: [{ jenis: 'quran', teks: 'QS. Al-Ikhlas: 3' }],
        },
        {
          label: 'Ayat 4',
          nomor: 4,
          arab: 'وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ',
          latin: 'Wa lam yakul lahū kufuwan aḥad.',
          arti: 'Dan tidak ada seorang pun yang setara dengan-Nya.',
          makna:
            'Tidak ada makhluk yang menyamai Allah dalam zat, sifat, maupun perbuatan-Nya. Ayat ini menutup surah dengan penegasan kesendirian-Nya.',
          rujukan: [{ jenis: 'quran', teks: 'QS. Al-Ikhlas: 4' }],
        },
      ],
    },
  ],
  status: 'terbit',
  direviewOleh: 'Menunggu review guru/ustadz',
  diperbarui: '2026-12-08',
};
