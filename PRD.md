# PRD: Makna Sholat

| | |
|---|---|
| Nama sementara | Makna Sholat |
| Versi dokumen | 0.2 (draf) |
| Tanggal | 4 Desember 2026 |
| Pemilik | Tio |
| Dokumen terkait | `desain.md` (desain UI/UX dan teknis) |

## 1. Ringkasan

Makna Sholat adalah situs statis berbahasa Indonesia yang menjelaskan makna bacaan dalam sholat, dari doa iftitah sampai salam. Setiap bacaan disajikan dengan teks Arab, transliterasi latin, arti, dan penjelasan singkat, dalam tampilan yang tenang dan nyaman dibaca di ponsel maupun desktop.

Situs dibangun dengan SvelteKit, tanpa akun, tanpa iklan, dan tanpa pelacakan pribadi.

> Catatan implementasi (v1.0.0): stack final yang diimplementasikan memakai React 18 + TypeScript + Vite (bukan SvelteKit), dengan prerender statis, Vitest, Playwright, dan Workbox untuk dukungan offline/PWA. Konten awal berasal dari serangkaian penjelasan bacaan sholat yang disusun dengan pola tetap: Arab, latin, arti, lalu penjelasan. Pola itu menjadi format baku situs ini.

Desain visualnya sudah dibuat dan disetujui lewat mockup mobile dan desktop (tema terang dan gelap), mockup HTML interaktif, dan demo animasi. Versi 0.2 dokumen ini menyelaraskan kebutuhan dengan hasil tersebut (lihat bagian 5 dan 15).

## 2. Latar belakang dan masalah

Hipotesis berikut perlu divalidasi dengan calon pengguna (lihat bagian 12):

- Banyak orang hafal bacaan sholat tetapi belum memahami maknanya, sehingga sholat terasa seperti rutinitas hafalan.
- Penjelasan makna tersebar di buku, video, dan artikel dengan format berbeda-beda, sehingga sulit diikuti berurutan sesuai gerakan sholat.
- Sebagian halaman web yang ada tidak nyaman dibaca di ponsel, terutama untuk teks Arab dan transliterasinya.

## 3. Tujuan dan non-tujuan

### Tujuan

| ID | Tujuan | Ukuran keberhasilan |
|---|---|---|
| G1 | Pengguna memahami makna setiap bacaan sholat | Halaman bacaan mana pun dicapai dari beranda dalam 1 ketukan |
| G2 | Pengguna mengikuti alur sholat secara berurutan | Pindah ke bacaan sebelumnya atau berikutnya dalam 1 ketukan |
| G3 | Pengguna dapat berlatih menghafal | Latin dan arti dapat disembunyikan, lalu diungkap per bagian |
| G4 | Konten akurat dan dapat ditelusuri | 100% bacaan terbit punya rujukan dan status review |
| G5 | Situs cepat, ringan, dan inklusif | Lighthouse mobile ≥ 95 dan WCAG 2.2 AA |

### Non-tujuan (v1)

- Bukan panduan fikih lengkap (syarat sah, thaharah, dan seterusnya) dan bukan sumber fatwa.
- Tidak ada akun, komentar, atau konten buatan pengguna.
- Tidak ada audio bacaan (butuh kejelasan lisensi rekaman).
- Tidak ada bahasa selain Indonesia.
- Tidak ada iklan atau monetisasi.
- Bukan aplikasi hafalan penuh (pengulangan berjarak, skor, dan sejenisnya).

## 4. Pengguna sasaran

| Persona | Deskripsi | Kebutuhan utama |
|---|---|---|
| P1. Pembelajar dewasa | Sudah hafal bacaan sholat, ingin memahami maknanya | Penjelasan ringkas tapi bermakna, nyaman dibaca malam hari |
| P2. Pengajar atau orang tua | Menyiapkan materi untuk anak atau murid | Urutan yang jelas, mode latihan, halaman yang bisa dicetak |
| P3. Pemula | Baru belajar sholat | Latin yang jelas, arti sederhana, alur yang tidak membingungkan |

Konteks pemakaian: dominan di ponsel, sesi singkat (3 sampai 10 menit), sering malam hari atau sambil menunggu, kualitas jaringan bervariasi.

## 5. Keputusan yang sudah diambil

| Hal | Keputusan | Catatan |
|---|---|---|
| Framework | SvelteKit (Svelte 5) dengan TypeScript | Dipilih pemilik produk |
| Jenis situs | Statis (prerender), tanpa backend | Konten hidup di repositori |
| Bahasa | Indonesia | Bahasa lain masuk P2 |
| Arah visual | "Lembar kitab yang tenang": krem, hijau zamrud, emas redup, teks Arab sebagai pusat | Disetujui lewat mockup |
| Tema | Terang, malam (hijau tua pekat), dan sepia | Tersedia di semua layar mockup; footer selalu berlatar langit malam |
| Navigasi | Bar kapsul melayang. Desktop: logo di kiri, Alur sholat dan Tentang di tengah, tombol tema, ukuran teks, dan "Mulai membaca" di kanan. Mobile: logo dan dua tombol bulat | |
| Alur sholat | Mobile: garis waktu vertikal. Desktop: panggung langkah dan jalur 11 nomor | Tanpa label fase. Urutan harus terbaca tanpa ambigu (susunan zig-zag ditolak) |
| Penanda langkah | Kata pembuka bacaan dalam tulisan Arab | Ikon umum (panah, matahari, bintang) dan ikon manusia ditolak |
| Kartu bacaan | Arab, latin, dan kotak berlabel "Arti"; "Makna" di bawah kartu | Fitur renungan dihapus |
| Latar | Polos di halaman bacaan dan Tentang | Tanpa pola di belakang teks, agar mudah dibaca |
| Footer | Langit malam penuh (bulan, bintang berkelip, tombol jeda) di semua halaman | Menggantikan gambar siluet masjid di footer; siluet masjid hanya di hero Beranda |
| Gerak | Sepuluh animasi A sampai J (lihat FR-23 dan FR-24) | Pustaka: animasi bawaan Svelte dan View Transitions API |
| Ejaan | "sholat" dan turunannya | Konsisten dengan draf konten |
| Data pengguna | Hanya preferensi tampilan di perangkat | Tanpa akun dan tanpa server |

## 6. Cakupan konten v1

Tiap bacaan menjadi satu halaman dan satu langkah dalam alur. Total 11 langkah.

| Urutan | Slug | Judul | Varian | Catatan |
|---|---|---|---|---|
| 1 | `iftitah` | Iftitah | 3 versi (Allahu akbar kabira, Allahumma ba'id baini, Wajjahtu wajhiya) | Teks lengkap versi ketiga perlu diambil dari sumber; draf baru memuat ringkasannya |
| 2 | `al-fatihah` | Al-Fatihah | 1 | 7 ayat dan bagian Aamiin; catatan fikih tentang basmalah sebagai ayat pertama |
| 3 | `surat-pendek` | Surat pendek | 1 | Al-Ikhlas sebagai contoh awal |
| 4 | `ruku` | Ruku' | 2 (dengan dan tanpa "wa bihamdih") | |
| 5 | `itidal` | I'tidal | 2 (ringkas dan panjang) | Bacaan imam dan makmum ditulis sebagai catatan |
| 6 | `sujud` | Sujud | 1 | |
| 7 | `duduk-antara-dua-sujud` | Duduk di antara dua sujud | 2 (lengkap dan ringkas) | |
| 8 | `tasyahud` | Tasyahud | 1 | Membedakan tasyahud awal dan akhir |
| 9 | `sholawat` | Sholawat | 1 | Sholawat Ibrahimiyyah; catatan perbedaan hukum antarmazhab |
| 10 | `doa-sebelum-salam` | Doa sebelum salam | 1 | Memuat doa perlindungan dan doa sapu jagat |
| 11 | `salam` | Salam | 1 | |

Struktur isi setiap bagian: Arab, latin, arti di dalam kartu, lalu makna singkat di bawah kartu. Catatan fikih dan rujukan muncul bila ada.

Belum masuk v1: takbiratul ihram, doa qunut, dan dzikir setelah sholat (lihat FR-21).

## 7. Kebutuhan fungsional

Prioritas: P0 wajib untuk v1.0.0, P1 diupayakan untuk v1.0.0, P2 setelah v1.

| ID | Fitur | Prioritas |
|---|---|---|
| FR-01 | Beranda: hero, kartu fitur, dan alur sholat | P0 |
| FR-02 | Halaman bacaan (kartu Arab, latin, Arti; Makna; catatan fikih; rujukan) | P0 |
| FR-03 | Navigasi langkah (Sebelumnya, Berikutnya, indikator posisi) | P0 |
| FR-04 | Varian bacaan dengan pemilih versi | P0 |
| FR-05 | Tema terang, malam, dan ikuti perangkat | P0 |
| FR-06 | Ukuran teks Arab (4 tingkat) | P0 |
| FR-07 | Mode latihan (sembunyikan latin dan arti) | P0 |
| FR-08 | Halaman Tentang (sumber, transliterasi, perbedaan pendapat, koreksi, disclaimer) | P0 |
| FR-09 | Responsif dan aksesibel | P0 |
| FR-10 | SEO, metadata berbagi, sitemap, halaman 404 | P0 |
| FR-11 | Tema sepia | P1 |
| FR-12 | Tata letak desktop tiga kolom (rel langkah, bacaan, kolom catatan) | P0 |
| FR-13 | Gaya cetak | P1 |
| FR-14 | Salin teks per bagian | P0 |
| FR-15 | Kunci integritas teks Arab di CI | P1 |
| FR-16 | Mode offline (PWA) | P1 |
| FR-17 | Pencarian judul dan arti | P2 |
| FR-18 | Audio bacaan | P2 |
| FR-19 | Kuis dan flashcard | P2 |
| FR-20 | Versi bahasa Inggris | P2 |
| FR-21 | Konten tambahan: takbiratul ihram, doa qunut, dzikir setelah sholat | P2 |
| FR-22 | Pelacak progres hafalan (lokal) | P2 |
| FR-23 | Animasi dasar: pindah langkah, pil ayat, mode latihan, ukuran teks, tombol salin | P0 |
| FR-24 | Animasi aksen: ganti tema, alur bertahap, panggung langkah, Basmalah per kata, langit malam | P1 |
| FR-25 | Bar navigasi kapsul dan footer langit malam di semua halaman | P0 |

### Kriteria penerimaan (P0)

**FR-01 Beranda**
- Hero hijau berisi Basmalah, judul "Pahami setiap bacaan sholat", satu kalimat pengantar, tombol "Mulai dari Iftitah", dan siluet masjid; Basmalah muncul per kata (lihat FR-24).
- Tiga kartu fitur: Arab jelas, Mode latihan, Tema malam.
- Alur sholat menampilkan 11 langkah berurutan tanpa label fase. Setiap langkah punya nomor, judul, keterangan singkat (misalnya "3 versi"), dan kata pembuka bacaan dalam tulisan Arab.
- Mobile: garis waktu vertikal, satu kartu per langkah.
- Desktop (mulai lebar 1024px): panggung dua panel untuk langkah terpilih (kiri: nomor langkah, judul, keterangan, tombol "Buka bacaan", tombol panah; kanan: cuplikan Arab, latin, arti) dan di bawahnya jalur 11 nomor. Mengklik nomor mengganti isi panggung.
- Tanpa JavaScript, daftar 11 langkah tetap terbaca dan setiap baris menaut ke halaman bacaannya.

**FR-02 Halaman bacaan**
- Kartu berisi lencana "Ayat n dari 7" (untuk bacaan berayat), teks Arab RTL dengan `lang="ar"` dan rata kanan, latin, dan kotak berlabel "Arti".
- "Makna" tampil di bawah kartu; catatan fikih dan rujukan muncul bila ada (kolom catatan di desktop, di bawah konten di mobile).
- Bacaan yang punya beberapa ayat menampilkan pemilih ayat berupa deretan lingkaran bernomor.
- Latar halaman polos, tanpa pola di belakang teks.
- Konten inti tampil tanpa JavaScript.

**FR-03 Navigasi langkah**
- "Sebelumnya" dan "Berikutnya" menampilkan nama halaman tujuan.
- Langkah pertama tidak punya "Sebelumnya"; langkah terakhir menampilkan "Kembali ke daftar isi" sebagai pengganti "Berikutnya".
- Indikator "Langkah n dari 11: judul" selalu sesuai posisi.

**FR-04 Varian bacaan**
- Bacaan dengan lebih dari satu varian menampilkan pemilih "Versi bacaan".
- Tanpa JavaScript, semua varian tampil berurutan; dengan JavaScript, hanya varian terpilih yang tampil.
- Varian terpilih tersimpan di hash URL sehingga dapat dibagikan.

**FR-05 Tema**
- Pilihan: Ikuti perangkat (bawaan), Terang, Malam.
- Pilihan tersimpan di perangkat dan berlaku di semua halaman.
- Tidak ada kedipan warna saat halaman dimuat.

**FR-06 Ukuran teks Arab**
- Empat tingkat; berlaku ke semua teks Arab; tersimpan.
- Pada tingkat terbesar, tidak ada teks Arab terpotong dan tidak ada gulir horizontal di layar 320px.

**FR-07 Mode latihan**
- Dua pengaturan terpisah: sembunyikan latin dan sembunyikan arti.
- Bagian yang tersembunyi diganti tombol "Tampilkan latin" atau "Tampilkan arti" per bagian.
- Pengaturan tersimpan; keadaan ungkapan per bagian tidak tersimpan.

**FR-08 Tentang**
- Hero berisi judul, satu paragraf, dan panel dengan kata اقْرَأْ ("Bacalah").
- Lima bagian dipisah garis tipis: Tujuan situs, Sumber dan verifikasi (jalur empat tahap: Draf, Diverifikasi, Direview guru, Terbit), Cara membaca latin (kotak tanda ā, ī, ū, ʿ, ḥ, ṣ), Perbedaan pendapat (contoh basmalah), dan panel Laporkan koreksi (tautan ke GitHub Issues).
- Penutup berisi وَاللَّهُ أَعْلَمُ dan pernyataan bahwa situs bukan pengganti belajar langsung dari guru.
- Desktop: daftar "Di halaman ini" di sisi kiri sebagai penanda bagian.
- Latar polos, tanpa pola di belakang teks.

**FR-09 Responsif dan aksesibel**
- Memenuhi WCAG 2.2 AA; seluruh fungsi dapat dipakai dengan keyboard; fokus terlihat.
- Nyaman di lebar 320px sampai 1920px, tanpa gulir horizontal.
- Animasi mati saat `prefers-reduced-motion` aktif.

**FR-10 SEO dan berbagi**
- Semua halaman diprerender; masing-masing punya `title`, `description`, dan metadata Open Graph yang unik.
- `sitemap.xml` dan `robots.txt` tersedia; halaman 404 punya tautan kembali.

**FR-12 Tata letak desktop**
- Mulai lebar 1024px halaman bacaan memakai tiga kolom: rel 11 langkah di kiri (langkah aktif disorot), kolom bacaan di tengah, dan kolom catatan di kanan.
- Kolom catatan berisi Rujukan, Catatan fikih (hanya bila ada), dan Mode latihan berupa dua saklar.

**FR-14 Salin teks**
- Tombol salin menyalin Arab, latin, dan arti bagian yang sedang tampil; ikon berubah jadi centang selama sekitar 1,5 detik.

**FR-23 dan FR-24 Animasi**
- Durasi dan perilaku mengikuti demo animasi yang disetujui:
  - Pindah langkah: isi lama memudar sambil bergeser (140 ms), isi baru masuk dari arah tombol (260 ms).
  - Pil ayat: pil hijau meluncur ke ayat terpilih (300 ms), isi kartu muncul dari bawah (240 ms).
  - Mode latihan: teks kabur terbuka dengan transisi blur 400 ms.
  - Ukuran teks Arab: transisi ukuran huruf 250 ms.
  - Tombol salin: mengecil saat ditekan, ikon berubah jadi centang.
  - Ganti tema (P1): lingkaran warna meluas dari tombol selama 650 ms; tanpa dukungan browser, warna berganti halus.
  - Alur bertahap (P1): item muncul satu per satu (380 ms, jeda 90 ms) dan garis jalur menggambar sekali saat terlihat.
  - Panggung langkah (P1): nomor aktif membesar dengan pantulan kecil, isi panggung memudar masuk.
  - Basmalah per kata (P1): sekali di hero, 600 ms, jeda 160 ms per kata. Teks Arab tidak boleh dianimasikan per huruf agar sambungan huruf tetap utuh.
  - Langit malam (P1): bintang berkelip pelan 3 sampai 6 detik; ada tombol "Jeda bintang".
- Perpindahan antar halaman memudar halus (View Transitions API) bila didukung browser.
- Semua animasi mati bila pengguna mengaktifkan "kurangi gerakan" di perangkat.

**FR-25 Bar navigasi dan footer**
- Bar kapsul melayang dan menempel di atas saat digulir; di desktop memuat tautan Alur sholat dan Tentang dengan penanda halaman aktif.
- Footer berlatar langit malam di semua halaman, berisi logo, kalimat pengantar, tautan Jelajahi (Alur sholat, Tentang situs) dan Bantu kami (Laporkan koreksi, Sumber konten), serta catatan bahwa situs bukan pengganti guru.

## 8. Kebutuhan non-fungsional

| Aspek | Target |
|---|---|
| Performa | Lighthouse mobile ≥ 95 untuk Performance, Accessibility, Best Practices, dan SEO; LCP < 2,5 detik di 4G; JS awal ≤ 60 KB gzip |
| Font | Dihosting sendiri, subset Latin dan Arab, `font-display: swap`; font Arab dipreload di halaman bacaan |
| Aksesibilitas | WCAG 2.2 AA; navigasi keyboard penuh; target sentuh ≥ 44×44 px; `lang` dan `dir` benar untuk teks Arab; menghormati `prefers-reduced-motion` dan `forced-colors`; teks dapat diperbesar 200% |
| Kompatibilitas | Dua versi terakhir Chrome, Safari, Firefox, Edge; diuji di perangkat Android dan iOS nyata; lebar mulai 320px |
| Progressive enhancement | Konten inti terbaca tanpa JavaScript |
| Privasi | Tanpa cookie dan tanpa pelacak pihak ketiga; preferensi hanya di `localStorage`; analitik (bila ada) tanpa cookie dan tanpa data pribadi |
| Keamanan | Situs statis; CSP ketat (skrip inline diberi hash); tidak ada input pengguna yang dirender |
| Gerak | Semua animasi mati bila `prefers-reduced-motion`; bintang footer dapat dijeda; tidak ada animasi per huruf Arab; durasi interaksi ≤ 700 ms; efek View Transitions punya cadangan tanpa efek |
| Keandalan konten | Build gagal bila data konten tidak valid, atau bila ada bacaan terbit tanpa rujukan dan reviewer |
| Pemeliharaan | TypeScript strict; konten terpisah dari kode; CI hijau wajib sebelum merge |

## 9. Model konten dan tata kelola

### 9.1 Model data

```ts
type Rujukan = {
  jenis: 'quran' | 'hadits' | 'kitab' | 'lainnya';
  teks: string;          // "HR. Muslim" atau "QS. Al-An'am: 162-163"
  url?: string;
};

type Bagian = {
  label?: string;        // "Ayat 5"
  nomor?: number;        // untuk medali ayat
  arab: string;
  latin: string;
  arti: string;
  makna?: string;        // Markdown terbatas
  catatanFikih?: string; // Markdown terbatas
  rujukan?: Rujukan[];
};

type Varian = {
  id: string;            // "allahu-akbar-kabira"
  label: string;         // "Allahu akbar kabira"
  bagian: Bagian[];      // minimal 1
};

type Bacaan = {
  slug: string;
  urutan: number;        // 1..n, menentukan alur dan navigasi
  judul: string;
  ringkasan: string;     // satu kalimat untuk daftar isi dan meta description
  kapan: string;         // "Setelah iftitah, pada setiap rakaat"
  pembuka: string;       // kata pembuka Arab, penanda langkah di daftar alur
  varian: Varian[];      // minimal 1
  status: 'draf' | 'diverifikasi' | 'direview' | 'terbit';
  direviewOleh?: string;
  diperbarui: string;    // tanggal ISO
};
```

Contoh satu bagian:

```ts
const contoh: Bagian = {
  label: 'Ayat 5',
  nomor: 5,
  arab: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ',
  latin: 'Iyyāka naʿbudu wa iyyāka nastaʿīn.',
  arti: 'Hanya kepada Engkaulah kami menyembah, dan hanya kepada Engkaulah kami memohon pertolongan.',
  makna: 'Titik balik Al-Fatihah: dari membicarakan Allah menjadi berbicara langsung kepada-Nya.',
};
```

### 9.2 Alur status konten

| Status | Arti |
|---|---|
| `draf` | Ditulis, belum diperiksa |
| `diverifikasi` | Penulis sudah mencocokkan teks Arab, arti, dan rujukan dengan sumber |
| `direview` | Guru atau ustadz sudah memeriksa; nama dicatat di `direviewOleh` |
| `terbit` | Lolos `content:check` dan siap tampil |

Build produksi mensyaratkan semua bacaan berstatus `terbit`. Build preview boleh memuat status lain dengan penanda "Draf" di halaman.

### 9.3 Pedoman penulisan konten

- Teks Arab disalin dari sumber tepercaya, bukan diketik ulang, dan disimpan tanpa normalisasi.
- Arti ayat mengikuti terjemahan resmi (misalnya terjemahan Kemenag); arti doa dan hadits harus dapat ditelusuri ke sumber.
- Makna singkat (target ≤ 120 kata per bagian). Bedakan dalil dari pendapat ulama, dan sebut mazhab bila membahas perbedaan.
- Jangan menulis klaim hadits tanpa rujukan.
- Nada tenang, hormat, dan tidak menggurui.
- Tulis ﷺ setelah nama Nabi; ejaan dan transliterasi mengikuti `desain.md`.

### 9.4 Sumber

- Al-Qur'an: sumber teks digital tepercaya (misalnya Al-Qur'an digital Kemenag atau Tanzil); periksa ketentuan lisensi dan atribusinya.
- Hadits: kitab hadits primer (Shahih Bukhari, Shahih Muslim, dan lainnya) dengan riwayat yang jelas.
- Penjelasan: kitab syarah dan tafsir yang dapat ditelusuri.

## 10. Arsitektur singkat

- SvelteKit (Svelte 5, runes) dengan TypeScript strict; `adapter-static` dengan prerender penuh.
- Konten sebagai modul TypeScript bertipe di repositori, divalidasi saat build.
- Preferensi pengguna di `localStorage` (kunci `ms:prefs:v1`), tanpa backend.
- Font dihosting sendiri; hosting statis (Vercel atau Netlify) dengan preview per PR.
- Pengujian dengan Vitest dan Playwright (plus axe); CI di GitHub Actions.
- Animasi memakai transisi bawaan Svelte (`svelte/transition`, `svelte/animate`, `svelte/motion`) dan View Transitions API lewat `onNavigate`; GSAP atau Motion hanya bila kelak dibutuhkan.

Rincian ada di `desain.md`, bagian 9 sampai 11.

## 11. Rencana pengerjaan

Alur kerja: rencana (dokumen ini) → GitHub issues → implementasi di branch → commit. Versi naik hanya setelah satu milestone selesai penuh; v1.0.0 dirilis setelah M7. Konvensi commit, PR, dan label ada di `desain.md`, bagian 11.

Label yang disarankan: `type:` feat, fix, content, docs, chore, test, ci, perf; `area:` ui, content, a11y, perf, seo, infra; `priority:` P0, P1, P2.

### M1. Foundation (v0.1.0)
Tujuan: repositori siap dikerjakan, token desain dan CI berjalan.
- [ ] chore: scaffold SvelteKit with TypeScript strict and adapter-static `P0`
- [ ] chore: configure ESLint, Prettier, and svelte-check `P0`
- [ ] ci: add GitHub Actions (lint, check, test, build) and Dependabot `P0`
- [ ] chore: connect Vercel or Netlify with preview deploys per PR `P0`
- [ ] feat(ui): add design tokens (light, dark, sepia) and base styles `P0`
- [ ] feat(ui): self-host fonts (Amiri Quran, Amiri, Lora, Plus Jakarta Sans) `P0`
- [ ] docs: add prd.md and desain.md to /docs, PR template, issue templates, labels, and milestones `P0`

### M2. Content model (v0.2.0)
Tujuan: konten bertipe, tervalidasi, dan bisa dimuat.
- [ ] feat(content): define types and validation schema (Bacaan, Varian, Bagian, Rujukan) `P0`
- [ ] feat(content): add loader with ordering and prev/next helpers `P0`
- [ ] test(content): unit tests for schema and loader `P0`
- [ ] feat(content): add `content:check` script (status and reference rules) `P0`
- [ ] content: seed Al-Fatihah and Sujud to unblock UI work `P0`
- [ ] feat(content): Arabic integrity lock (hash) in CI `P1`

### M3. Core pages (v0.3.0)
Tujuan: pengguna bisa menelusuri alur dan membaca satu bacaan di mobile dan desktop.
- [ ] feat(ui): site layout with floating pill navbar (mobile and desktop) and skip link `P0`
- [ ] feat(ui): home hero with Basmalah, CTA, and mosque skyline illustration `P0`
- [ ] feat(ui): feature cards row (Arab jelas, Mode latihan, Tema malam) `P0`
- [ ] feat(ui): alur sholat with mobile timeline and desktop stage plus 11-step track `P0`
- [ ] feat(ui): reading page with Bagian card, ayat chips, Makna, and step navigation `P0`
- [ ] feat(ui): desktop three-column reading layout (step rail, reading, notes column) `P0`
- [ ] feat(ui): variant picker with no-JS fallback `P0`
- [ ] feat(ui): about page (hero, sections, table of contents, correction panel) `P0`
- [ ] feat(ui): night-sky footer on all pages `P0`
- [ ] feat(seo): metadata, sitemap, robots, and 404 page `P0`

### M4. Preferences and motion (v0.4.0)
Tujuan: pengguna dapat menyesuaikan tampilan baca dan antarmuka bergerak halus.
- [ ] feat(prefs): preferences store with persistence and anti-flash script `P0`
- [ ] feat(ui): display settings (theme, Arabic size) and practice mode with blur reveal `P0`
- [ ] feat(ui): copy text per part with check-mark feedback `P0`
- [ ] feat(ui): sepia theme `P1`
- [ ] feat(motion): step transition by direction, ayat pill slide, Arabic size transition `P0`
- [ ] feat(motion): cross-page view transition and reduced-motion handling `P0`
- [ ] feat(motion): circular theme reveal with View Transitions fallback `P1`
- [ ] feat(motion): staggered alur reveal, drawing path line, and stage spring `P1`
- [ ] feat(motion): Basmalah word reveal in hero `P1`
- [ ] feat(motion): twinkling footer stars with pause control `P1`

### M5. Content complete (v0.5.0)
Tujuan: 11 bacaan terisi, terverifikasi, dan direview.
- [ ] content: add 11 bacaan, one issue each: iftitah, al-fatihah, surat-pendek, ruku, itidal, sujud, duduk-antara-dua-sujud, tasyahud, sholawat, doa-sebelum-salam, salam `P0`
- [ ] content: verify Arabic text, translations, and references against primary sources `P0`
- [ ] content: review by teacher or ustadz, then set status to `direview` `P0`

### M6. Quality (v0.6.0)
Tujuan: lolos target aksesibilitas, performa, dan uji perangkat nyata.
- [ ] test(a11y): axe checks in Playwright and manual screen reader pass `P0`
- [ ] test(e2e): key flows (navigation, variants, theme, practice mode, no-JS) `P0`
- [ ] perf: font subsetting, preload, and Lighthouse budget in CI `P0`
- [ ] test: check Arabic rendering on real Android and iOS devices `P0`
- [ ] test(visual): check contrast of dark and sepia themes with tooling `P0`
- [ ] test(motion): verify all animations stop with reduced motion `P0`
- [ ] feat(print): print stylesheet `P1`
- [ ] feat(pwa): offline support `P1`

### M7. Release (v1.0.0)
Tujuan: rilis publik.
- [ ] docs: README, CHANGELOG, and license `P0`
- [ ] chore: domain, robots, and analytics decision `P0`
- [ ] content: final review and content freeze `P0`
- [ ] chore: release v1.0.0 `P0`

## 12. Validasi dan metrik

**Teknis**
- Lighthouse mobile ≥ 95 di semua kategori; nol pelanggaran axe tingkat serius atau kritis.
- Build gagal bila data konten tidak valid (diuji dengan fixture yang sengaja salah).
- Semua animasi berhenti saat `prefers-reduced-motion` aktif (uji manual dan e2e).

**Konten**
- 11 dari 11 bacaan berstatus `terbit`, semua rujukan terisi, dan kunci integritas teks Arab tidak berbeda.

**Uji pengguna (5 sampai 8 orang, campuran P1 sampai P3)**
Tugas: (1) temukan makna sujud, (2) pindah ke bacaan berikutnya, (3) sembunyikan latin dan arti lalu ungkap satu bagian, (4) ganti ke tema malam dan perbesar teks Arab.
Target: ≥ 80% menyelesaikan semua tugas tanpa bantuan; penilaian kejelasan rata-rata ≥ 4 dari 5.

**Umpan balik berkelanjutan**
- Kanal koreksi lewat GitHub Issues; setiap koreksi konten dicatat di CHANGELOG.

## 13. Risiko

| Risiko | Dampak | Mitigasi |
|---|---|---|
| Kesalahan pada teks Arab, terjemahan, atau rujukan | Menyesatkan pembaca dan merusak kepercayaan | Salin dari sumber tepercaya, kunci hash, review guru atau ustadz sebelum terbit, kanal koreksi, riwayat perubahan |
| Perbedaan pendapat antarmazhab disajikan kurang adil | Salah paham atau tersinggung | Sebut mazhab dan dalil, nada netral, reviewer memeriksa bagian ini |
| Teks Arab tampil rusak (harakat terpotong, glyph hilang) | Bacaan salah terbaca | Font Arab khusus, uji perangkat nyata, tes visual, line-height ≥ 2 |
| Lisensi teks Al-Qur'an, terjemahan, atau font | Masalah hukum atau atribusi | Periksa lisensi sumber sebelum M5 dan catat atribusi di halaman Tentang |
| Ruang lingkup melebar (audio, kuis, bahasa) | v1 molor | Batasi ke P0 dan P1; sisanya masuk backlog P2 |
| Font Arab berukuran besar memperlambat halaman | Skor performa turun | Subset, `unicode-range`, preload hanya di halaman bacaan, ukur di M6 |
| Satu pengembang | Jadwal tidak pasti | Milestone dan issue kecil, CI ketat |
| Animasi mengganggu kekhusyukan | Pembaca terdistraksi | Gerak halus dan hanya menjawab tindakan, satu momen mencolok (hero), mati dengan kurangi gerakan, tombol jeda bintang |
| View Transitions API belum didukung semua browser | Efek lingkaran tema dan fade antar halaman tidak muncul | Cadangan: tema berganti halus tanpa efek, halaman berganti seperti biasa |

## 14. Keputusan terbuka

| ID | Keputusan | Usulan | Tenggat |
|---|---|---|---|
| D-01 | Nama final dan domain | Makna Sholat; alternatif: Bacaan dan Makna, Sholat Dipahami | Sebelum M7 |
| D-02 | Reviewer konten | Tunjuk 1 sampai 2 guru atau ustadz | Sebelum M5 |
| D-03 | Mazhab acuan untuk catatan fikih | Sebut perbedaan secara netral; mazhab Syafi'i disebut lebih dulu karena konteks Indonesia, dengan persetujuan reviewer | Sebelum M5 |
| D-04 | Standar transliterasi | Diakritik ringan (ā, ī, ū, ʿ) plus panduan baca di halaman Tentang; alternatif: latin sederhana tanpa diakritik | Sebelum M5 |
| D-05 | Lisensi | Kode: MIT; konten: putuskan setelah memeriksa lisensi sumber | Sebelum M7 |
| D-06 | Analitik | Tanpa analitik di v1; bila perlu, layanan tanpa cookie | Sebelum M7 |
| D-07 | Styling | CSS scoped Svelte dengan token, tanpa Tailwind | M1 |
| D-08 | Hosting | Vercel atau Netlify | M1 |
| D-09 | Bahasa Inggris dan audio | Setelah v1 | Setelah M7 |
| D-10 | Rujukan hadits tiap bacaan (mockup memakai rujukan contoh hanya untuk Al-Fatihah dan Al-Ikhlas) | Isi saat verifikasi sumber | Sebelum M5 |
| D-11 | Kalimat di halaman Tentang ("ditinjau guru") | Sesuaikan dengan proses review yang benar-benar berjalan | Sebelum M7 |

## 15. Status desain dan mockup

| Deliverable | Isi | Status |
|---|---|---|
| Kanvas desain | 12 papan: Beranda, Bacaan, dan Tentang untuk mobile dan desktop, masing-masing tema terang dan gelap | Disetujui, ada revisi kecil mungkin |
| Mockup HTML | `index.html`, `bacaan.html`, `tentang.html` dengan `style.css` dan `app.js`; interaktif dan responsif | Sepuluh animasi terpasang |
| Demo animasi | Halaman demo sepuluh animasi dengan pilihan "Pakai" | Semua dipilih |
| `desain.md` | Spesifikasi desain dan arsitektur | Masih versi 0.1; perlu diperbarui agar sesuai keputusan di bagian 5 |

## Lampiran: glosarium domain

| Istilah | Arti dalam proyek ini |
|---|---|
| Alur | Urutan 11 langkah bacaan sholat dari iftitah sampai salam |
| Langkah | Satu halaman bacaan dalam alur |
| Bacaan | Satu unit konten dengan slug, urutan, dan status |
| Varian | Salah satu versi bacaan yang sah (misalnya tiga versi iftitah) |
| Bagian | Satu blok Arab, latin, dan arti (misalnya satu ayat) |
| Makna | Uraian singkat makna satu bagian, tampil di bawah kartu bacaan |
| Pembuka | Kata pembuka bacaan dalam tulisan Arab, penanda langkah di daftar alur |
| Panggung | Panel besar di Beranda desktop untuk langkah terpilih |
| Jalur | Baris 11 nomor langkah di bawah panggung |
| Catatan fikih | Catatan tentang hukum atau perbedaan pendapat |
| Rujukan | Sumber ayat, hadits, atau kitab |
| Mode latihan | Pengaturan untuk mengaburkan latin dan arti agar bisa menguji hafalan |

## Riwayat perubahan

| Versi | Tanggal | Perubahan |
|---|---|---|
| 0.1 | 21 September 2026 | Draf awal |
| 0.2 | 4 Desember 2026 | Menyelaraskan dengan desain final: bar kapsul, alur (panggung dan jalur), kartu bacaan dengan "Makna" (renungan dihapus), halaman Tentang baru, footer langit malam, tiga tema, sepuluh animasi (FR-23 sampai FR-25), tata letak desktop tiga kolom, dan milestone M3, M4, M6 yang diperbarui |
