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
          arab: 'اللهُ أَكْبَرُ كَبِيرًا',
          latin: 'Allāhu akbar kabīrā',
          arti: 'Allah Maha Besar dengan sebesar-besarnya.',
          makna:
            'Pembukaan ini berisi takbir, tahmid, dan tasbih: mengagungkan, memuji, dan menyucikan Allah sepanjang hari, dari pagi sampai petang.',
        },
      ],
    },
  ],
  status: 'draf',
  diperbarui: '2026-12-05',
};
