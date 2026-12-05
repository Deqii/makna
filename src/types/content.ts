export type RujukanJenis = 'quran' | 'hadits' | 'kitab' | 'lainnya';

export type Rujukan = {
  jenis: RujukanJenis;
  teks: string;
  url?: string;
};

export type Bagian = {
  label?: string;
  nomor?: number;
  arab: string;
  latin: string;
  arti: string;
  makna?: string;
  catatanFikih?: string;
  rujukan?: Rujukan[];
};

export type Varian = {
  id: string;
  label: string;
  bagian: Bagian[];
};

export type ContentStatus = 'draf' | 'diverifikasi' | 'direview' | 'terbit';

export type Bacaan = {
  slug: string;
  urutan: number;
  judul: string;
  ringkasan: string;
  kapan: string;
  pembuka: string;
  varian: Varian[];
  status: ContentStatus;
  direviewOleh?: string;
  diperbarui: string;
};
