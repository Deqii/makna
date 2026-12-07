import { describe, expect, it } from 'vitest';
import type { Bacaan } from '../../types/content';
import { bacaanSchema, validateBacaanCollection } from '../schema';
import {
  ALL_BACAAN,
  getAdjacentBacaan,
  getBacaanBySlug,
  getBacaanByUrutan,
} from '../index';

const makeBagian = (overrides: Partial<Bacaan['varian'][number]['bagian'][number]> = {}) => ({
  arab: 'بِسْمِ اللَّهِ',
  latin: 'Bismillah',
  arti: 'Dengan nama Allah',
  rujukan: [{ jenis: 'quran' as const, teks: 'QS. Al-Fatihah: 1' }],
  ...overrides,
});

const makeBacaan = (overrides: Partial<Bacaan> = {}): Bacaan => ({
  slug: 'iftitah',
  urutan: 1,
  judul: 'Iftitah',
  ringkasan: 'Doa pembuka sholat.',
  kapan: 'Setelah takbiratul ihram.',
  pembuka: 'اللَّهُ أَكْبَرُ',
  varian: [
    {
      id: 'allahu-akbar-kabira',
      label: 'Allahu akbar kabira',
      bagian: [makeBagian()],
    },
  ],
  status: 'terbit',
  direviewOleh: 'Ustadz Ahmad',
  diperbarui: '2026-12-05',
  ...overrides,
});

const collection = (): Bacaan[] => [
  makeBacaan({ slug: 'iftitah', urutan: 1, judul: 'Iftitah' }),
  makeBacaan({ slug: 'fatihah', urutan: 2, judul: 'Fatihah' }),
  makeBacaan({ slug: 'ruku', urutan: 3, judul: 'Ruku' }),
];

describe('bacaanSchema', () => {
  it('menerima bacaan terbit yang lengkap', () => {
    const result = bacaanSchema.safeParse(makeBacaan());

    expect(result.success).toBe(true);
  });

  it('menolak bacaan terbit tanpa direviewOleh', () => {
    const withoutReviewer = makeBacaan();
    delete withoutReviewer.direviewOleh;

    const result = bacaanSchema.safeParse(withoutReviewer);

    expect(result.success).toBe(false);
  });

  it('menolak bacaan terbit dengan direviewOleh kosong', () => {
    const result = bacaanSchema.safeParse(makeBacaan({ direviewOleh: '   ' }));

    expect(result.success).toBe(false);
  });

  it('menolak bacaan terbit yang salah satu bagiannya tanpa rujukan', () => {
    const noRujukan = makeBacaan();
    noRujukan.varian[0]!.bagian[0] = makeBagian({ rujukan: [] });

    const result = bacaanSchema.safeParse(noRujukan);

    expect(result.success).toBe(false);
  });

  it('menolak slug yang bukan kebab-case lowercase', () => {
    const result = bacaanSchema.safeParse(makeBacaan({ slug: 'Iftitah Sholat' }));

    expect(result.success).toBe(false);
  });

  it('menolak urutan kurang dari 1', () => {
    const result = bacaanSchema.safeParse(makeBacaan({ urutan: 0 }));

    expect(result.success).toBe(false);
  });

  it('menolak tanggal diperbarui yang bukan YYYY-MM-DD', () => {
    const result = bacaanSchema.safeParse(makeBacaan({ diperbarui: '05-12-2026' }));

    expect(result.success).toBe(false);
  });
});

describe('validateBacaanCollection', () => {
  it('menerima koleksi dengan urutan berurutan dan slug unik', () => {
    expect(() => validateBacaanCollection(collection())).not.toThrow();
  });

  it('menolak urutan duplikat', () => {
    const items = collection();
    items[1] = makeBacaan({ slug: 'fatihah', urutan: 1 });

    expect(() => validateBacaanCollection(items)).toThrow(/urutan/i);
  });

  it('menolak urutan yang tidak berurutan 1..N', () => {
    const items = collection();
    items[1] = makeBacaan({ slug: 'fatihah', urutan: 5 });

    expect(() => validateBacaanCollection(items)).toThrow(/urutan/i);
  });

  it('menolak slug duplikat', () => {
    const items = collection();
    items[1] = makeBacaan({ slug: 'iftitah', urutan: 2 });

    expect(() => validateBacaanCollection(items)).toThrow(/slug/i);
  });

  it('menolak varian.id duplikat dalam satu bacaan', () => {
    const items = collection();
    const bacaan = items[0]!;
    bacaan.varian = [
      { id: 'sama', label: 'A', bagian: [makeBagian()] },
      { id: 'sama', label: 'B', bagian: [makeBagian()] },
    ];

    expect(() => validateBacaanCollection(items)).toThrow(/varian/i);
  });
});

describe('loader helpers', () => {
  it('getBacaanBySlug menemukan bacaan berdasarkan slug', () => {
    expect(getBacaanBySlug('fatihah', collection())?.judul).toBe('Fatihah');
  });

  it('getBacaanBySlug mengembalikan undefined bila tidak ada', () => {
    expect(getBacaanBySlug('tidak-ada', collection())).toBeUndefined();
  });

  it('getBacaanByUrutan menemukan bacaan berdasarkan urutan', () => {
    expect(getBacaanByUrutan(3, collection())?.slug).toBe('ruku');
  });

  it('getAdjacentBacaan pada posisi awal hanya punya next', () => {
    const { prev, next } = getAdjacentBacaan(1, collection());

    expect(prev).toBeUndefined();
    expect(next?.slug).toBe('fatihah');
  });

  it('getAdjacentBacaan pada posisi akhir hanya punya prev', () => {
    const { prev, next } = getAdjacentBacaan(3, collection());

    expect(prev?.slug).toBe('fatihah');
    expect(next).toBeUndefined();
  });

  it('getAdjacentBacaan pada posisi tengah punya prev dan next', () => {
    const { prev, next } = getAdjacentBacaan(2, collection());

    expect(prev?.slug).toBe('iftitah');
    expect(next?.slug).toBe('ruku');
  });
});

describe('ALL_BACAAN', () => {
  const expectedSlugs = [
    'iftitah',
    'al-fatihah',
    'surat-pendek',
    'ruku',
    'itidal',
    'sujud',
    'duduk-antara-dua-sujud',
    'tasyahud',
    'sholawat',
    'doa-sebelum-salam',
    'salam',
  ];

  it('berisi 11 bacaan', () => {
    expect(ALL_BACAAN).toHaveLength(11);
  });

  it('memiliki slug sesuai urutan PRD Bagian 6', () => {
    expect(ALL_BACAAN.map((bacaan) => bacaan.slug)).toEqual(expectedSlugs);
  });

  it('memiliki urutan 1..11 tanpa celah', () => {
    expect(ALL_BACAAN.map((bacaan) => bacaan.urutan)).toEqual(
      Array.from({ length: 11 }, (_, index) => index + 1),
    );
  });

  it('lolos validateBacaanCollection', () => {
    expect(() => validateBacaanCollection([...ALL_BACAAN])).not.toThrow();
  });

  it('setiap bacaan lolos bacaanSchema', () => {
    for (const bacaan of ALL_BACAAN) {
      const result = bacaanSchema.safeParse(bacaan);
      expect(result.success, `${bacaan.slug}: ${JSON.stringify(result.error?.issues)}`).toBe(true);
    }
  });

  it('Al-Fatihah memuat 7 ayat dengan teks Arab identik app.js dan bagian Aamiin', () => {
    const fatihah = getBacaanBySlug('al-fatihah', ALL_BACAAN);
    expect(fatihah).toBeDefined();

    const bagian = fatihah!.varian[0]!.bagian;
    const ayat = bagian.filter((item) => typeof item.nomor === 'number');
    expect(ayat).toHaveLength(7);
    expect(bagian.some((item) => item.label === 'Aamiin')).toBe(true);
    expect(ayat.map((bagian) => bagian.arab)).toEqual([
      'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
      'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
      'الرَّحْمَٰنِ الرَّحِيمِ',
      'مَالِكِ يَوْمِ الدِّينِ',
      'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ',
      'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ',
      'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
    ]);
  });
});
