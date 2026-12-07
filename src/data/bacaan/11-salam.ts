import type { Bacaan } from '../../types/content';

export const salam: Bacaan = {
  slug: 'salam',
  urutan: 11,
  judul: 'Salam',
  ringkasan: 'Dua kali, ke kanan lalu ke kiri.',
  kapan: 'Dibaca di akhir sholat, dua kali ke kanan lalu ke kiri.',
  pembuka: 'السَّلَامُ عَلَيْكُمْ',
  varian: [
    {
      id: 'salam',
      label: 'Salam',
      bagian: [
        {
          arab: 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ',
          latin: 'As-salāmu ʿalaikum wa raḥmatullāh.',
          arti: 'Semoga keselamatan dan rahmat Allah tercurah kepada kalian.',
          makna:
            'Salam menutup sholat dengan doa keselamatan bagi sesama, setelah berdialog dengan Allah. Diucapkan dua kali sambil menoleh ke kanan lalu ke kiri, sebagai tanda bahwa sholat telah selesai dan kebaikan dibagikan ke dua arah.',
          catatanFikih:
            'Menurut jumhur ulama, salam pertama hukumnya wajib dan salam kedua sunnah. Sebagian riwayat menyebut bacaan “As-salāmu ʿalaikum wa raḥmatullāh” untuk kedua arah.',
          rujukan: [{ jenis: 'hadits', teks: 'HR. Muslim no. 582' }],
        },
      ],
    },
  ],
  status: 'terbit',
  direviewOleh: 'Menunggu review guru/ustadz',
  diperbarui: '2026-12-08',
};
