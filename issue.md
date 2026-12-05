# Daftar Issue Implementasi: Rewrite Makna Sholat ke React.js

Dokumen ini memecah [implementation_plan.md](file:///C:/Users/user/.gemini/antigravity/brain/2fbd5497-cd59-481c-b743-1f05e0e0d331/implementation_plan.md) dan [PRD.md](./PRD.md) menjadi tiket kerja atomik yang siap dikerjakan secara berurutan oleh junior developer atau model AI yang lebih kecil.

> **Status Repositori Saat Ini:**
> - Prototipe lama (`index.html`, `bacaan.html`, `tentang.html`, `style.css`, `app.js`) telah dipindahkan ke folder `legacy-prototype/` sebagai referensi visual & data.
> - File konfigurasi awal (`package.json`, `tsconfig.json`, `vite.config.ts`, `eslint.config.js`, `index.html`) sudah dibuat di root, namun `npm install` belum dijalankan.
> - **Catatan Windows PowerShell:** Jika `npm` diblokir oleh Execution Policy (`npm.ps1 cannot be loaded`), gunakan `npm.cmd` (mis. `npm.cmd install`, `npm.cmd run build`).

---

## Ringkasan Urutan Eksekusi & Milestone

| Urutan | Issue | Judul Singkat | Milestone | Prioritas | Dependensi |
|---|---|---|---|---|---|
| 1 | ISSUE-01 | Install dependencies & verifikasi setup awal | M1 (`v0.1.0`) | P0 | - |
| 2 | ISSUE-02 | Migrasi design tokens, global CSS, animasi & font | M1 (`v0.1.0`) | P0 | ISSUE-01 |
| 3 | ISSUE-03 | Tipe TypeScript konten, schema Zod, & loader | M2 (`v0.2.0`) | P0 | ISSUE-01 |
| 4 | ISSUE-04 | Migrasi data awal 11 bacaan dari `app.js` | M2 (`v0.2.0`) | P0 | ISSUE-03 |
| 5 | ISSUE-05 | Skrip `content:check` & lock hash teks Arab | M2 (`v0.2.0`) | P0 / P1 | ISSUE-04 |
| 6 | ISSUE-06 | Komponen `Icon` & `PrefsContext` (`ms:prefs:v1`) | M1 / M4 | P0 / P1 | ISSUE-02 |
| 7 | ISSUE-07 | `Layout`, `Navbar` kapsul, & `NightSkyFooter` | M3 (`v0.3.0`) | P0 / P1 | ISSUE-06 |
| 8 | ISSUE-08 | `HomePage` (`MosqueHero`, fitur, `AlurSection`) | M3 (`v0.3.0`) | P0 / P1 | ISSUE-04, ISSUE-07 |
| 9 | ISSUE-09 | `BacaanPage` layout 3 kolom, `StepRail`, `VariantPicker`, `AyatChips` | M3 (`v0.3.0`) | P0 | ISSUE-04, ISSUE-07 |
| 10 | ISSUE-10 | `ReadingCard` (salin + mode latihan), `NotesSidebar`, `StepPagination` | M3 / M4 | P0 | ISSUE-09 |
| 11 | ISSUE-11 | `TentangPage` (TOC scroll-spy) & `NotFoundPage` (404) | M3 (`v0.3.0`) | P0 | ISSUE-07 |
| 12 | ISSUE-12 | Prerender statis, metadata SEO, `sitemap.xml`, View Transitions | M3 / M4 | P0 | ISSUE-08, ISSUE-10, ISSUE-11 |
| 13 | ISSUE-13 | Lengkapi & verifikasi konten 11 bacaan (`terbit`) | M5 (`v0.5.0`) | P0 | ISSUE-05, ISSUE-10 |
| 14 | ISSUE-14 | Playwright E2E, uji no-JS, & axe WCAG 2.2 AA | M6 (`v0.6.0`) | P0 | ISSUE-12 |
| 15 | ISSUE-15 | GitHub Actions CI & Dependabot | M1 / M6 | P0 | ISSUE-14 |
| 16 | ISSUE-16 | Mode offline / PWA (opsional P1) | M6 (`v0.6.0`) | P1 | ISSUE-12 |
| 17 | ISSUE-17 | Dokumentasi (`README`, `CHANGELOG`, `LICENSE`) & rilis `v1.0.0` | M7 (`v1.0.0`) | P0 | ISSUE-13, ISSUE-15 |

---

## Milestone M1 — Foundation & Design Tokens (`v0.1.0`)

### ISSUE-01: Install dependencies dan verifikasi setup Vite + TypeScript + ESLint + Vitest
- **Labels:** `type:chore`, `area:infra`, `priority:P0`
- **Depends on:** —
- **Tujuan:** Memastikan seluruh paket npm terpasang dan proyek React + TypeScript minimal dapat di-typecheck, di-lint, di-test, dan dijalankan di `vite dev`.
- **File Terkait:**
  - `[READ]` `package.json`, `tsconfig.json`, `vite.config.ts`, `eslint.config.js`, `index.html`
  - `[NEW]` `src/test-setup.ts`, `src/main.tsx`, `src/App.tsx`
- **Langkah Implementasi:**
  1. Jalankan `npm install` (atau `npm.cmd install` di Windows PowerShell).
  2. Buat `src/test-setup.ts` berisi `import '@testing-library/jest-dom/vitest';`.
  3. Buat placeholder minimal `src/App.tsx` (render `<main>Makna Sholat</main>`) dan `src/main.tsx` (`createRoot`).
  4. Pastikan `npm run typecheck`, `npm run lint`, dan `vite` berjalan tanpa error.
- **Acceptance Criteria:**
  - [ ] `node_modules` dan `package-lock.json` terbentuk.
  - [ ] `npm run typecheck` lolos dengan 0 error (`strict: true`, `noUncheckedIndexedAccess: true`).
  - [ ] `npm run lint` lolos dengan 0 error.
  - [ ] `npm run dev` menampilkan halaman placeholder di browser.
- **Verification:** `npm run typecheck && npm run lint`

---

### ISSUE-02: Migrasi design tokens, base styles, animasi, print styles, dan self-hosted fonts
- **Labels:** `type:feat`, `area:ui`, `priority:P0`
- **Depends on:** `ISSUE-01`
- **Tujuan:** Memindahkan seluruh CSS dari `legacy-prototype/style.css` ke struktur stylesheet modular lengkap dengan font self-hosted, aturan `prefers-reduced-motion`, `.skip-link`, dan gaya cetak (`@media print`).
- **File Terkait:**
  - `[READ]` `legacy-prototype/style.css`
  - `[NEW]` `src/styles/tokens.css`, `src/styles/global.css`, `src/styles/animations.css`
  - `[MODIFY]` `src/main.tsx`
- **Langkah Implementasi:**
  1. Di `src/styles/tokens.css`, salin **persis** variabel CSS baris 1–4 dari `legacy-prototype/style.css`:
     - `:root` (light): `--bg:#FBF7EF`, `--card:#fff`, `--text:#1F2A24`, `--t2:#3E4A43`, `--mut:#5E655C`, `--pri:#1B5E4B`, `--onp:#FBF7EF`, `--acc:#B8893B`, `--line:#E7DFCB`, `--tint:#E3EFE9`, `--gold:#F6EBD2`, `--goldt:#8A6420`, `--hero:#1B5E4B`, `--herot:#FBF7EF`, `--hero2:#D7E6DF`, `--hb:#FBF7EF`, `--hc:#1B5E4B`, `--sil:#124A3B`, `--sil2:#0F3A2E`, `--sk:1`.
     - `html[data-theme=dark]` dan `html[data-theme=sepia]` serta `html[data-size="1"]`, `"3"`, `"4"`.
  2. Di `src/styles/global.css`, migrasikan aturan reset, tipografi (`.ar`, `.lat`, `.mut`, `h1,h2,h3`), komponen dasar (`.nav`, `.btn`, `.chip`, `.card`, `.ci`, `.dv`, `.hero`, `.feats`, `.stage`, `.alur`, `.foot`, `.read`, `.ahero`, `.abody`, `.pipe`, `.syms`, `.call`, `.green`, `.close`), dan breakpoint `@media(min-width:760px)` serta `@media(min-width:1024px)`.
  3. Tambahkan `.skip-link` (tersembunyi di luar layar secara default, terlihat jelas saat `:focus-visible` di pojok kiri atas).
  4. Tambahkan `@media print` (FR-13): sembunyikan `.nav`, `.foot`, `.rail`, `.chips`, `.pn`, `.ctop button`, dan `.sw`; pastikan teks Arab, Latin, Arti, dan Makna tercetak rapi dengan latar putih dan tinta gelap.
  5. Di `src/styles/animations.css`, salin aturan `@view-transition`, `html.tt::view-transition-*`, `.pill`, `.ic` (copy check feedback), `.sky2`/`.s`/`.mn`/`@keyframes tw`/`@keyframes gl`/`.pzb`, dan `@media(prefers-reduced-motion:reduce)`.
  6. Di `src/main.tsx`, impor font self-hosted (`@fontsource/plus-jakarta-sans/400.css`, `500.css`, `600.css`; `@fontsource/lora/500.css`, `400-italic.css`; `@fontsource/amiri/400.css`; `@fontsource/amiri-quran/400.css`) sebelum `tokens.css`, `global.css`, `animations.css`.
- **Acceptance Criteria:**
  - [ ] Tidak ada request eksternal ke `fonts.googleapis.com` di `index.html` maupun CSS.
  - [ ] Semua 3 tema (`light`, `dark`, `sepia`) dan 4 ukuran Arab (`1..4`) berfungsi lewat atribut `data-theme` dan `data-size` pada `<html>`.
  - [ ] `prefers-reduced-motion: reduce` mematikan semua animasi dan transisi.
  - [ ] Print preview menyembunyikan navbar, footer, dan kontrol interaktif.
- **Verification:** `npm run typecheck && npm run lint`

---

## Milestone M2 — Content Model, Migrasi Data Awal & Validasi (`v0.2.0`)

### ISSUE-03: Definisikan tipe TypeScript konten, schema Zod, dan helper loader
- **Labels:** `type:feat`, `area:content`, `priority:P0`
- **Depends on:** `ISSUE-01`
- **Tujuan:** Membangun kontrak data konten yang ketat sesuai PRD Bagian 9.1–9.2 beserta fungsi loader terurut dan unit test.
- **File Terkait:**
  - `[READ]` `PRD.md` (Bagian 9.1 & 9.2)
  - `[NEW]` `src/types/content.ts`, `src/data/schema.ts`, `src/data/index.ts`, `src/data/__tests__/content.test.ts`
- **Langkah Implementasi:**
  1. Buat `src/types/content.ts` dengan tipe `Rujukan`, `Bagian`, `Varian`, `ContentStatus` (`'draf' | 'diverifikasi' | 'direview' | 'terbit'`), dan `Bacaan`.
  2. Buat `src/data/schema.ts` menggunakan `zod`:
     - Validasi semua field wajib (`slug` lowercase kebab-case, `urutan` integer `>= 1`, `diperbarui` format `YYYY-MM-DD`, `varian` min 1, `bagian` min 1).
     - Validasi aturan terbit (`superRefine`): jika `status === 'terbit'`, wajib memiliki `direviewOleh` tidak kosong dan setiap `Bagian` wajib memiliki `rujukan` min 1 item.
     - Buat fungsi `validateBacaanCollection(items: Bacaan[])` yang memastikan `urutan` berurutan `1..N` tanpa duplikat, `slug` unik, dan `varian.id` unik per bacaan.
  3. Buat `src/data/index.ts` yang mengekspor `ALL_BACAAN` (terurut `urutan` naik) dan helper:
     - `getBacaanBySlug(slug: string): Bacaan | undefined`
     - `getBacaanByUrutan(urutan: number): Bacaan | undefined`
     - `getAdjacentBacaan(urutan: number): { prev?: Bacaan; next?: Bacaan }`
  4. Buat unit test di `src/data/__tests__/content.test.ts` (minimal uji validasi gagal untuk fixture terbit tanpa rujukan/reviewer, duplikat urutan, serta `getAdjacentBacaan` untuk posisi awal dan akhir).
- **Acceptance Criteria:**
  - [ ] Tipe `Bacaan` cocok 100% dengan PRD Bagian 9.1.
  - [ ] Schema menolak bacaan berstatus `'terbit'` yang belum punya `direviewOleh` atau `rujukan`.
  - [ ] Unit test lolos via `npm test`.
- **Verification:** `npm run typecheck && npm test`

---

### ISSUE-04: Migrasi data awal 11 bacaan dari `legacy-prototype/app.js`
- **Labels:** `type:content`, `area:content`, `priority:P0`
- **Depends on:** `ISSUE-03`
- **Tujuan:** Memindahkan seluruh data hardcoded (`D`, `A`, `MK`, `NT`) dari `legacy-prototype/app.js` ke 11 modul TypeScript agar komponen UI di M3 bisa langsung memakai data nyata.
- **File Terkait:**
  - `[READ]` `legacy-prototype/app.js` (baris 22–48), `PRD.md` (Bagian 6)
  - `[NEW]` `src/data/bacaan/01-iftitah.ts` s.d. `11-salam.ts`
  - `[MODIFY]` `src/data/index.ts`, `src/data/__tests__/content.test.ts`
- **Langkah Implementasi:**
  1. Buat 11 file sesuai urutan dan slug di PRD Bagian 6:
     - `01-iftitah.ts` (`slug: 'iftitah'`, `urutan: 1`)
     - `02-al-fatihah.ts` (`slug: 'al-fatihah'`, `urutan: 2`) — isi lengkap **7 ayat** dari array `A` di `app.js`, sertakan `rujukan: [{ jenis: 'quran', teks: 'QS. Al-Fatihah: 1..7' }]`, status `'diverifikasi'`.
     - `03-surat-pendek.ts` (`slug: 'surat-pendek'`, `urutan: 3`)
     - `04-ruku.ts` (`slug: 'ruku'`, `urutan: 4`)
     - `05-itidal.ts` (`slug: 'itidal'`, `urutan: 5`)
     - `06-sujud.ts` (`slug: 'sujud'`, `urutan: 6`)
     - `07-duduk-antara-dua-sujud.ts` (`slug: 'duduk-antara-dua-sujud'`, `urutan: 7`)
     - `08-tasyahud.ts` (`slug: 'tasyahud'`, `urutan: 8`)
     - `09-sholawat.ts` (`slug: 'sholawat'`, `urutan: 9`)
     - `10-doa-sebelum-salam.ts` (`slug: 'doa-sebelum-salam'`, `urutan: 10`)
     - `11-salam.ts` (`slug: 'salam'`, `urutan: 11`)
  2. Untuk bacaan selain Al-Fatihah, gunakan data dari `D`, `MK`, dan `NT` di `app.js` dengan `status: 'draf'` terlebih dahulu (untuk `01-iftitah`, `04-ruku`, `05-itidal`, `07-duduk-antara-dua-sujud`, boleh siapkan placeholder varian kedua bila belum ada teks lengkap, atau 1 varian dulu agar akurat tanpa mengarang hadits).
  3. Isi field `pembuka` dengan kata pembuka Arab dari `legacy-prototype/index.html` baris 39–49 (mis. `'اللهُ أَكْبَرُ'`, `'الْحَمْدُ لِلَّهِ'`, dst.).
  4. Daftarkan ke-11 file di `src/data/index.ts` dan tambahkan test di `content.test.ts` bahwa `ALL_BACAAN` berjumlah 11 dan lolos `validateBacaanCollection`.
- **Acceptance Criteria:**
  - [ ] Semua 11 bacaan tersedia di `ALL_BACAAN` dengan urutan `1..11` dan slug persis sesuai PRD Bagian 6.
  - [ ] Teks Arab Al-Fatihah 7 ayat identik byte-per-byte dengan `legacy-prototype/app.js`.
  - [ ] `npm test` dan `npm run typecheck` lolos.
- **Verification:** `npm run typecheck && npm test`

---

### ISSUE-05: Buat skrip `content:check` dan kunci integritas teks Arab (SHA-256)
- **Labels:** `type:feat`, `area:content`, `priority:P0`
- **Depends on:** `ISSUE-04`
- **Tujuan:** Menyediakan gate validasi otomatis agar build gagal jika data konten cacat, belum terbit (saat `--strict`), atau teks Arab berubah tanpa izin (FR-15).
- **File Terkait:**
  - `[NEW]` `scripts/content-check.ts`, `scripts/arabic-lock.json`
  - `[MODIFY]` `package.json`
- **Langkah Implementasi:**
  1. Buat `scripts/content-check.ts` yang mengimpor `ALL_BACAAN` dan `validateBacaanCollection`.
  2. Hitung SHA-256 (memakai `node:crypto`) untuk setiap `pembuka` dan setiap `bagian.arab` dengan key `<slug>/<varian.id>/<index>`.
  3. Dukungan argumen CLI:
     - Default (`npm run content:check`): validasi schema + verifikasi hash terhadap `scripts/arabic-lock.json` (gagal dengan exit code 1 jika ada ketidakcocokan).
     - `--update-lock`: tulis ulang `scripts/arabic-lock.json` setelah perubahan konten yang sah.
     - `--strict`: wajibkan semua 11 bacaan berstatus `'terbit'`.
  4. Jalankan `npx tsx scripts/content-check.ts --update-lock` untuk menghasilkan lock awal, lalu uji `npm run content:check`.
- **Acceptance Criteria:**
  - [ ] `npm run content:check` keluar dengan kode `0` pada data valid.
  - [ ] Mengubah satu harakat Arab tanpa `--update-lock` membuat `npm run content:check` gagal (exit code `1`).
  - [ ] `npm run content:check -- --strict` gagal jika masih ada bacaan berstatus selain `'terbit'`.
- **Verification:** `npm run content:check`

---

## Milestone M1/M3/M4 — Shared Shell, Ikon & Preferensi (`v0.3.0`)

### ISSUE-06: Buat komponen `Icon`, hook `useReducedMotion`, dan `PrefsContext`
- **Labels:** `type:feat`, `area:ui`, `priority:P0`
- **Depends on:** `ISSUE-02`
- **Tujuan:** Menggantikan manipulasi DOM langsung untuk ikon SVG, tema, ukuran teks Arab, dan mode latihan dengan React Context yang persisten (`ms:prefs:v1`) dan mendukung efek lingkaran View Transitions.
- **File Terkait:**
  - `[READ]` `legacy-prototype/app.js` (baris 2–19)
  - `[NEW]` `src/components/Icon.tsx`, `src/hooks/useReducedMotion.ts`, `src/context/PrefsContext.tsx`, `src/context/__tests__/PrefsContext.test.tsx`
- **Langkah Implementasi:**
  1. Di `src/components/Icon.tsx`, salin seluruh path SVG dari objek `P` dan simbol `#i-oct` di `app.js` ke dictionary bertipe `IconName`: `'moon' | 'type' | 'cr' | 'cl' | 'book' | 'copy' | 'eye' | 'bulb' | 'check' | 'pencil' | 'cap' | 'globe' | 'msg' | 'scale' | 'oct'`.
  2. Buat `src/hooks/useReducedMotion.ts` yang mendengarkan `matchMedia('(prefers-reduced-motion: reduce)')` secara aman untuk SSR/prerender (default `false` jika `window` tidak ada).
  3. Buat `src/context/PrefsContext.tsx`:
     - State: `themeSetting: 'system' | 'light' | 'dark' | 'sepia'`, `resolvedTheme: 'light' | 'dark' | 'sepia'`, `size: 1 | 2 | 3 | 4`, `hideLatin: boolean`, `hideArti: boolean`.
     - Saat mount, baca `ms:prefs:v1` dari `localStorage` (dengan fallback baca `ms:theme` / `ms:size` bila ada).
     - Sinkronkan `document.documentElement.dataset.theme = resolvedTheme` dan `dataset.size = String(size)`.
     - Sediakan `cycleTheme(triggerEl?: HTMLElement | null)` (siklus `light -> dark -> sepia -> light` atau `system -> light -> dark -> sepia`), `setThemeSetting`, `cycleSize()` (`1 -> 2 -> 3 -> 4 -> 1`), `setHideLatin`, `setHideArti`, dan `togglePracticeAll()`.
     - Pada `cycleTheme`, jika `document.startViewTransition` tersedia dan `!reducedMotion` dan `triggerEl` ada, jalankan animasi `clipPath` lingkaran `650ms` `cubic-bezier(.65,0,.35,1)` + class `tt` di `<html>` persis seperti `app.js` baris 11–15.
  4. Tulis unit test di `PrefsContext.test.tsx` untuk persistence `ms:prefs:v1`, siklus ukuran `1..4`, dan perubahan `data-theme` & `data-size`.
- **Acceptance Criteria:**
  - [ ] Semua 15 ikon tampil identik dengan prototipe.
  - [ ] Perubahan tema, ukuran teks Arab, dan mode latihan tersimpan di `ms:prefs:v1`.
  - [ ] Tidak error saat dirender di Node (`renderToString` tanpa `window`).
- **Verification:** `npm run typecheck && npm test`

---

### ISSUE-07: Buat `Layout`, floating pill `Navbar`, dan `NightSkyFooter`
- **Labels:** `type:feat`, `area:ui`, `priority:P0`
- **Depends on:** `ISSUE-06`
- **Tujuan:** Membangun kerangka halaman bersama (FR-25) yang dipakai oleh Beranda, Bacaan, Tentang, dan 404.
- **File Terkait:**
  - `[READ]` `legacy-prototype/index.html` (header & footer), `legacy-prototype/app.js` (baris 77–81)
  - `[NEW]` `src/components/Navbar.tsx`, `src/components/NightSkyFooter.tsx`, `src/components/Layout.tsx`, `src/components/__tests__/Layout.test.tsx`
- **Langkah Implementasi:**
  1. `Navbar.tsx`:
     - Gunakan `<header className="nav">`.
     - Logo `<Link className="brand" to="/">` dengan `<span className="mark"><Icon name="oct" className="oct" /></span>Makna Sholat`.
     - `<nav className="links" aria-label="Utama">` berisi `<Link to="/#alur">` (`Alur sholat`) dan `<Link to="/tentang">` (`Tentang`) dengan `aria-current="page"` sesuai rute aktif (`useLocation()`).
     - `.tools`: tombol toggle tema (`aria-label="Ganti tema"` memanggil `cycleTheme(e.currentTarget)`), tombol ukuran teks (`aria-label="Ukuran teks Arab"` memanggil `cycleSize()`), dan CTA `<Link className="btn hm" to="/bacaan/iftitah">Mulai membaca</Link>`.
  2. `NightSkyFooter.tsx`:
     - Pindahkan kedua SVG langit malam (`.sk-m` dan `.sk-d`, bulan sabit `.mn`, dan koordinat bintang `.s` dengan `--d` & `animationDelay`) dari `app.js` baris 78–80 ke JSX.
     - Tambahkan tombol `<button type="button" className="pzb" aria-pressed={paused}>` (`Jeda bintang` / `Lanjutkan bintang`) yang menambahkan class `pz` pada `<footer className="foot">`.
     - Isi `.foot-in`: brand, deskripsi, `.cols` (`Jelajahi`: Alur sholat `/#alur`, Tentang situs `/tentang`; `Bantu kami`: Laporkan koreksi `/tentang#koreksi`, Sumber konten `/tentang#sumber`), dan `.note` disclaimer.
  3. `Layout.tsx`:
     - Render `<a href="#main-content" className="skip-link">Langsung ke konten utama</a>`, `<Navbar />`, `<main id="main-content" className={mainClassName}>{children}</main>`, dan `<NightSkyFooter />`.
- **Acceptance Criteria:**
  - [ ] Skip link dapat difokus dengan `Tab` dan melompat ke `#main-content`.
  - [ ] Tombol `Jeda bintang` mengubah `aria-pressed` dan menjeda animasi bintang/bulan di CSS.
  - [ ] Semua link navigasi memiliki `aria-current="page"` yang akurat.
- **Verification:** `npm run typecheck && npm run lint && npm test`

---

## Milestone M3 — Halaman Inti (`v0.3.0`)

### ISSUE-08: Bangun `HomePage` (`MosqueHero`, kartu fitur, dan `AlurSection`)
- **Labels:** `type:feat`, `area:ui`, `priority:P0`
- **Depends on:** `ISSUE-04`, `ISSUE-07`
- **Tujuan:** Mengimplementasikan Beranda (FR-01) lengkap dengan animasi Basmalah per kata, panggung langkah desktop, jalur 11 nomor, dan garis waktu vertikal mobile.
- **File Terkait:**
  - `[READ]` `legacy-prototype/index.html`, `legacy-prototype/app.js` (baris 21–37, 74–76)
  - `[NEW]` `src/hooks/useRevealOnScroll.ts`, `src/components/MosqueHero.tsx`, `src/components/AlurSection.tsx`, `src/pages/HomePage.tsx`
- **Langkah Implementasi:**
  1. `useRevealOnScroll.ts`: hook berbasis `IntersectionObserver` (`threshold: 0.2`) yang menganimasikan children (`380ms`, stagger `90ms`) dan opsional pseudo-element `::before` (`700ms`), hanya jika `!reducedMotion` dan `el.animate` tersedia.
  2. `MosqueHero.tsx`:
     - Render Basmalah `بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ` dipecah per **kata** (`split(/\s+/)`) menjadi `<span style={{ display: 'inline-block' }}>`, dianimasikan dengan Web Animations API (`600ms`, delay `160ms * i`, blur `6px -> 0`, `translateY(10px) -> none`) saat mount jika `!reducedMotion`. Jangan pernah memecah teks Arab per huruf.
     - CTA primer `<Link className="btn light" to="/bacaan/iftitah">Mulai dari Iftitah</Link>` dan `<Link className="btn ghost hm" to="/tentang">Tentang situs</Link>`.
     - Sertakan SVG `.mosque` persis seperti `legacy-prototype/index.html` baris 28.
  3. `AlurSection.tsx`:
     - State `activeIndex` (`0..10`, default `0`). Baca `ALL_BACAAN`.
     - `.stage` (tampil di desktop `>= 1024px` lewat CSS):
       - Kiri (`.st-l`): chip `Langkah {active.urutan} dari {ALL_BACAAN.length}`, `<h3>{active.judul}</h3>`, keterangan jumlah varian/bagian, `active.ringkasan`, tombol `<Link className="btn" to={/bacaan/${active.slug}}>Buka bacaan</Link>`, serta tombol panah sebelumnya/berikutnya untuk menggeser `activeIndex` di panggung (FR-01).
       - Kanan (`.st-r`): cuplikan `arab`, `latin`, `arti` dari `active.varian[0].bagian[0]`.
       - Saat `activeIndex` berubah, animasikan fade+slide (`260ms`) pada konten panggung dan pantulan `.no` (`210ms` -> `220ms`) bila `!reducedMotion`.
     - `<ol className="alur">` (11 item):
       - Di desktop (`>= 1024px`), klik link mengupdate `activeIndex` (`e.preventDefault()`); di mobile (`< 1024px`), klik langsung menavigasi ke `/bacaan/${b.slug}`.
  4. `HomePage.tsx`: gabungkan `MosqueHero`, 3 kartu `.feats` (`Arab jelas`, `Mode latihan`, `Tema malam`), dan `AlurSection`.
- **Acceptance Criteria:**
  - [ ] Tampilan mobile (`375px`) dan desktop (`1280px`) sesuai visual `legacy-prototype/index.html`.
  - [ ] Klik nomor di jalur desktop mengganti isi `.stage` tanpa reload; di mobile membuka `/bacaan/:slug`.
  - [ ] Basmalah hanya dianimasikan per kata dan berhenti bila `prefers-reduced-motion` aktif.
- **Verification:** `npm run typecheck && npm run lint && npm test`

---

### ISSUE-09: Bangun `BacaanPage` (layout 3 kolom, `StepRail`, `VariantPicker`, `AyatChips`)
- **Labels:** `type:feat`, `area:ui`, `priority:P0`
- **Depends on:** `ISSUE-04`, `ISSUE-07`
- **Tujuan:** Membangun kerangka halaman Bacaan (FR-02, FR-04, FR-12) beserta navigasi rel kiri, pemilih varian berbasis hash URL, dan pemilih ayat dengan pil geser hijau.
- **File Terkait:**
  - `[READ]` `legacy-prototype/bacaan.html`, `legacy-prototype/app.js` (baris 49–67)
  - `[NEW]` `src/components/StepRail.tsx`, `src/components/VariantPicker.tsx`, `src/components/AyatChips.tsx`, `src/pages/BacaanPage.tsx`
- **Langkah Implementasi:**
  1. Daftarkan rute `/bacaan/:slug` dan rute fallback `/bacaan` (jika ada query `?langkah=n`, redirect ke `/bacaan/${b.slug}`; jika tidak ada, redirect ke `/bacaan/iftitah`). Jika `:slug` tidak ditemukan, render `NotFoundPage`.
  2. `StepRail.tsx`: `<aside className="rail" aria-label="Alur sholat">` berisi daftar 11 `<Link to={/bacaan/${b.slug}}>` dengan `aria-current="step"` untuk langkah aktif.
  3. `VariantPicker.tsx` (FR-04):
     - Tampil hanya jika `varian.length > 1`.
     - Menyediakan tombol/radio berlabel `Versi bacaan` untuk memilih `varianId`.
     - Sinkronisasi pilihan ke URL hash (`#<varianId>`) melalui `window.location.hash` / `useLocation().hash`.
  4. `AyatChips.tsx` (FR-02, FR-23):
     - Tampil jika `bagian.length > 1`.
     - Render `<i className="pill" aria-hidden="true" />` yang bergeser (`transform: translate(x, y)` + `width`, `300ms`) mengikuti tombol aktif via `useLayoutEffect` dan `ResizeObserver`.
     - Tombol memakai `aria-pressed={i === activeBagianIndex}`.
  5. `BacaanPage.tsx`:
     - Gunakan `<Layout mainClassName="read">`.
     - Saat `slug` berubah, reset indeks bagian ke `0` (dan cocokkan hash bila ada).
     - Render indikator `Langkah {n} dari 11: {judul}`, `.seg` (11 `<i>` dengan `.on` untuk `i < urutan`), `<h1>`, `.sub`, `VariantPicker`, `AyatChips`.
- **Acceptance Criteria:**
  - [ ] Desktop (`>= 1024px`) menampilkan 3 kolom: `.rail` kiri, `<article id="pg">` tengah, dan `.notes` kanan.
  - [ ] URL lama `/bacaan?langkah=2` otomatis mengarah ke `/bacaan/al-fatihah`.
  - [ ] Memilih varian mengupdate hash URL dan bertahan saat halaman di-refresh.
  - [ ] Pil hijau pada `AyatChips` bergeser mulus ke tombol ayat terpilih.
- **Verification:** `npm run typecheck && npm run lint && npm test`

---

### ISSUE-10: Bangun `ReadingCard`, `NotesSidebar`, dan `StepPagination` beserta transisi
- **Labels:** `type:feat`, `area:ui`, `priority:P0`
- **Depends on:** `ISSUE-09`
- **Tujuan:** Melengkapi isi halaman bacaan: kartu teks Arab/Latin/Arti, tombol salin dengan umpan balik centang, mode latihan aksesibel, kolom catatan kanan, dan navigasi Sebelumnya/Berikutnya dengan animasi arah.
- **File Terkait:**
  - `[READ]` `legacy-prototype/bacaan.html`, `legacy-prototype/app.js` (baris 54–72)
  - `[NEW]` `src/components/ReadingCard.tsx`, `src/components/NotesSidebar.tsx`, `src/components/StepPagination.tsx`
  - `[MODIFY]` `src/pages/BacaanPage.tsx`, `src/styles/global.css`
- **Langkah Implementasi:**
  1. `ReadingCard.tsx`:
     - Header `.ctop`: badge `#tag` (`Ayat {i+1} dari {total}` jika multi-bagian, atau `varian.label` / `bacaan.kapan`), tombol Salin (memanggil `navigator.clipboard?.writeText(...)`, menampilkan class `.ok` selama `1500ms` dengan `aria-label="Tersalin"`), dan tombol cepat Mode latihan (`#hide`).
     - Teks Arab: `<p className="ar ar-xl" dir="rtl" lang="ar">`.
     - **Mode Latihan (FR-07):**
       - State lokal `revealedLatin` dan `revealedArti` (reset ke `false` tiap kali `slug`, `varianId`, atau `bagianIndex` berubah!).
       - Jika `hideLatin && !revealedLatin`: terapkan class `.blur` pada Latin dan tampilkan tombol aksesibel `"Tampilkan latin"` (bisa diklik atau diaktifkan via keyboard/Enter). Berlaku sama untuk `"Tampilkan arti"`.
     - Kartu **Makna** di bawah kartu bacaan (`.card.makna`): tampil jika `bagian.makna` ada, disertai chip `#ref` dari `bagian.rujukan[0]`.
  2. `NotesSidebar.tsx` (`<aside className="notes">`):
     - Kartu **Rujukan**: daftar `bagian.rujukan` (atau keterangan fallback jika masih `draf`).
     - Kartu **Catatan fikih**: dirender **hanya** jika `bagian.catatanFikih` ada.
     - Kartu **Mode latihan**: dua saklar `.sw` (`Sembunyikan latin` & `Sembunyikan arti`) terhubung ke `PrefsContext`.
  3. `StepPagination.tsx` (FR-03):
     - Tombol `Sebelumnya` (tersembunyi pada `urutan === 1`, menampilkan judul `prev.judul`).
     - Tombol `Berikutnya` (menampilkan `next.judul`; pada `urutan === 11` menampilkan `Selesai` & `Kembali ke daftar isi` menuju `/#alur`).
  4. **Animasi (FR-23):**
     - Saat pindah ayat (`AyatChips`), jalankan animasi fade+slide up (`240ms`) pada isi kartu.
     - Saat pindah langkah (`slug` berubah), animasikan container `#pg` masuk dari arah perpindahan (`260ms`, `translateX(±28px) -> none`) bila `!reducedMotion`.
- **Acceptance Criteria:**
  - [ ] Tombol Salin menyalin `arab + "\n" + latin + "\n" + arti` dan berubah jadi ikon centang 1,5 detik.
  - [ ] Mode latihan dapat diaktifkan per toggle di sidebar, per tombol mata di kartu, dan diungkap per bagian lewat klik maupun keyboard tanpa tersimpan ke `localStorage`.
  - [ ] Langkah 1 tidak punya tombol `Sebelumnya`; langkah 11 mengarahkan ke `/#alur`.
- **Verification:** `npm run typecheck && npm run lint && npm test`

---

### ISSUE-11: Bangun `TentangPage` (dengan TOC scroll-spy) dan `NotFoundPage` (404)
- **Labels:** `type:feat`, `area:ui`, `priority:P0`
- **Depends on:** `ISSUE-07`
- **Tujuan:** Menyelesaikan seluruh rute halaman aplikasi termasuk halaman Tentang (FR-08) dan halaman 404 (FR-10), serta manajemen `<title>` dan `<meta name="description">`.
- **File Terkait:**
  - `[READ]` `legacy-prototype/tentang.html`
  - `[NEW]` `src/hooks/useDocumentMeta.ts`, `src/pages/TentangPage.tsx`, `src/pages/NotFoundPage.tsx`
  - `[MODIFY]` `src/App.tsx`
- **Langkah Implementasi:**
  1. `useDocumentMeta.ts`: memperbarui `document.title` dan tag `<meta name="description">` saat halaman aktif di client.
  2. `TentangPage.tsx`:
     - Hero `.ahero` + panel `.iqra` (`اقْرَأْ`, `Iqraʾ`, `Bacalah. QS. Al-ʿAlaq: 1`).
     - Sidebar `.toc` (`Di halaman ini`) dengan `IntersectionObserver` scroll-spy untuk menandai link aktif (`.on`) sesuai section yang sedang terlihat.
     - 5 bagian `.sec`: `#tujuan`, `#sumber` (pipeline 4 tahap `.pipe` memakai `useRevealOnScroll`), `#latin` (6 kartu `.syms` memakai `useRevealOnScroll`), `#pendapat` (`.call` basmalah Syafi'i), dan `#koreksi` (panel `.green` dengan tautan GitHub Issues repo).
     - Penutup `.close` (`وَاللَّهُ أَعْلَمُ` + catatan bukan pengganti belajar langsung dari guru).
  3. `NotFoundPage.tsx`: halaman tenang dengan pesan bahwa halaman tidak ditemukan dan tombol kembali ke Beranda (`/`) serta Mulai Membaca (`/bacaan/iftitah`).
  4. Daftarkan semua rute di `src/App.tsx`: `/`, `/bacaan`, `/bacaan/:slug`, `/tentang`, dan `*` (`NotFoundPage`).
- **Acceptance Criteria:**
  - [ ] Semua 5 section di `TentangPage` tampil persis seperti `legacy-prototype/tentang.html`.
  - [ ] Scroll-spy pada TOC desktop memperbarui `.on` saat menggulir.
  - [ ] Mengakses URL acak (mis. `/tidak-ada`) menampilkan `NotFoundPage` dengan tautan kembali.
- **Verification:** `npm run typecheck && npm run lint && npm test`

---

## Milestone M3/M4 — Static Prerendering, SEO & View Transitions (`v0.4.0`)

### ISSUE-12: Tambahkan static prerender (`scripts/prerender.ts`), SEO metadata, dan View Transitions antar halaman
- **Labels:** `type:feat`, `area:seo`, `priority:P0`
- **Depends on:** `ISSUE-08`, `ISSUE-10`, `ISSUE-11`
- **Tujuan:** Menghasilkan HTML statis utuh untuk ke-13 rute + `404.html`, metadata Open Graph unik, `sitemap.xml`, dan `robots.txt` saat `npm run build` agar konten tetap terbaca tanpa JavaScript (FR-01, FR-02, FR-10).
- **File Terkait:**
  - `[NEW]` `src/entry-server.tsx`, `scripts/prerender.ts`
  - `[MODIFY]` `src/main.tsx`, `src/App.tsx`, `package.json`
- **Langkah Implementasi:**
  1. Buat `src/entry-server.tsx` mengekspor fungsi `renderRoute(url: string)` yang menggunakan `StaticRouter` + `renderToString` serta mengembalikan `{ html, title, description }`.
  2. Buat `scripts/prerender.ts` yang berjalan setelah `vite build` & `vite build --ssr`:
     - Membaca `dist/index.html` sebagai template.
     - Merender rute: `/`, `/tentang`, `/bacaan/iftitah` .. `/bacaan/salam` (ke `dist/<route>/index.html`), dan `/404` (ke `dist/404.html`).
     - Mengganti `<title>`, `<meta name="description">`, `<!--app-head-->` (Open Graph tags `og:title`, `og:description`, `og:type`, `canonical`), dan `<!--app-html-->`.
     - Menulis `dist/sitemap.xml` dan `dist/robots.txt`, lalu menghapus folder sementara `dist-ssr`.
  3. Di `src/main.tsx`: jika `#root` memiliki `innerHTML.trim()` selain `<!--app-html-->`, gunakan `hydrateRoot`; jika kosong (saat `vite dev`), gunakan `createRoot`.
  4. Di `src/App.tsx` (atau wrapper navigasi), tambahkan dukungan transisi fade halus antar halaman jika `document.startViewTransition` didukung dan `!reducedMotion`.
- **Acceptance Criteria:**
  - [ ] `npm run build` sukses tanpa error dan menghasilkan 13+ file HTML statis di `dist/`.
  - [ ] Membuka `dist/bacaan/al-fatihah/index.html` dengan JavaScript dimatikan tetap menampilkan teks Arab, Latin, Arti, dan link navigasi.
  - [ ] `dist/sitemap.xml` dan `dist/robots.txt` tersedia.
- **Verification:** `npm run build`

---

## Milestone M5 — Konten Lengkap & Terverifikasi (`v0.5.0`)

### ISSUE-13: Lengkapi, verifikasi, dan review seluruh konten 11 bacaan ke status `terbit`
- **Labels:** `type:content`, `area:content`, `priority:P0`
- **Depends on:** `ISSUE-05`, `ISSUE-10`
- **Tujuan:** Melengkapi seluruh varian, terjemahan resmi, rujukan primer (Al-Qur'an / Hadits), catatan fikih netral, dan review guru/ustadz untuk ke-11 bacaan (PRD Bagian 6 & 9.3).
- **File Terkait:**
  - `[MODIFY]` `src/data/bacaan/01-iftitah.ts` s.d. `11-salam.ts`, `scripts/arabic-lock.json`
- **Checklist Bacaan:**
  - [ ] `01-iftitah.ts` (3 varian: *Allahu akbar kabira*, *Allahumma ba'id baini*, *Wajjahtu wajhiya*)
  - [ ] `02-al-fatihah.ts` (7 ayat + bagian Aamiin + catatan fikih basmalah)
  - [ ] `03-surat-pendek.ts` (Al-Ikhlas 4 ayat lengkap + rujukan)
  - [ ] `04-ruku.ts` (2 varian: dengan & tanpa *wa bihamdih* + rujukan hadits)
  - [ ] `05-itidal.ts` (2 varian: ringkas & panjang + catatan imam/makmum)
  - [ ] `06-sujud.ts` (rujukan & makna lengkap)
  - [ ] `07-duduk-antara-dua-sujud.ts` (2 varian: lengkap & ringkas + rujukan)
  - [ ] `08-tasyahud.ts` (penjelasan tasyahud awal & akhir + rujukan)
  - [ ] `09-sholawat.ts` (Sholawat Ibrahimiyyah + catatan perbedaan hukum antarmazhab)
  - [ ] `10-doa-sebelum-salam.ts` (doa perlindungan 4 perkara + doa sapu jagat)
  - [ ] `11-salam.ts` (bacaan salam kanan-kiri + rujukan)
- **Langkah Penutup Issue:**
  1. Pastikan setiap bacaan memiliki `direviewOleh`, `diperbarui`, `rujukan` di setiap `Bagian`, dan `status: 'terbit'`.
  2. Jalankan `npx tsx scripts/content-check.ts --update-lock` lalu `npx tsx scripts/content-check.ts --strict`.
- **Acceptance Criteria:**
  - [ ] `npm run content:check -- --strict` lulus dengan 11/11 bacaan berstatus `terbit`.
  - [ ] Tidak ada klaim hadits tanpa rujukan primer; nada penulisan sesuai pedoman PRD 9.3.
- **Verification:** `npm run content:check -- --strict && npm test && npm run build`

---

## Milestone M6 & M7 — Quality, E2E, CI & Release (`v0.6.0` – `v1.0.0`)

### ISSUE-14: Tambahkan test Playwright E2E, uji no-JS, `320px`, `reduced-motion`, & axe WCAG 2.2 AA
- **Labels:** `type:test`, `area:a11y`, `priority:P0`
- **Depends on:** `ISSUE-12`
- **Tujuan:** Mengotomasi pengujian alur pengguna utama, kontras 3 tema, aksesibilitas axe, dan uji tampilan tanpa JavaScript.
- **File Terkait:**
  - `[MODIFY]` `package.json` (tambahkan `@playwright/test`, `@axe-core/playwright`, skrip `test:e2e`)
  - `[NEW]` `playwright.config.ts`, `tests/e2e/flows.spec.ts`, `tests/e2e/a11y.spec.ts`
- **Langkah Implementasi:**
  1. Konfigurasikan `playwright.config.ts` memakai `webServer: { command: 'npm run preview -- --port 4173', port: 4173 }`.
  2. Di `flows.spec.ts`:
     - Beranda desktop: klik langkah di jalur mengupdate `.stage`; klik `Buka bacaan` navigasi ke halaman bacaan.
     - Halaman Bacaan: navigasi `Berikutnya`/`Sebelumnya`, pilih ayat, pilih varian & reload cek URL hash, toggle mode latihan & reload cek persistensi, toggle tema & ukuran Arab & reload tanpa error, tombol Salin menampilkan centang.
     - Browser context `javaScriptEnabled: false`: cek `/`, `/bacaan/al-fatihah`, dan `/tentang` tetap menampilkan konten utama.
  3. Di `a11y.spec.ts`:
     - Jalankan `AxeBuilder` pada `/`, `/bacaan/al-fatihah`, `/tentang` di tema `light`, `dark`, dan `sepia` -> 0 pelanggaran `serious` / `critical`.
     - Set viewport `320×568` dengan `data-size="4"`: verifikasi `scrollWidth <= innerWidth`.
     - Set `reducedMotion: 'reduce'`: verifikasi tidak ada animasi berjalan.
- **Acceptance Criteria:**
  - [ ] Seluruh skenario `flows.spec.ts` dan `a11y.spec.ts` lulus pada hasil `npm run build`.
- **Verification:** `npm run build && npm run test:e2e`

---

### ISSUE-15: Siapkan GitHub Actions CI dan Dependabot
- **Labels:** `type:ci`, `area:infra`, `priority:P0`
- **Depends on:** `ISSUE-14`
- **Tujuan:** Memastikan setiap PR diverifikasi otomatis sebelum merge (PRD Bagian 8 & 11).
- **File Terkait:**
  - `[NEW]` `.github/workflows/ci.yml`, `.github/dependabot.yml`
- **Langkah Implementasi:**
  1. Buat `.github/workflows/ci.yml` yang berjalan pada `push` ke `main` dan `pull_request`, menjalankan:
     - `npm ci`
     - `npm run typecheck`
     - `npm run lint`
     - `npm run content:check`
     - `npm test`
     - `npm run build`
     - `npx playwright install --with-deps chromium` & `npm run test:e2e`
  2. Buat `.github/dependabot.yml` untuk pembaruan mingguan `npm` dan `github-actions`.
- **Acceptance Criteria:**
  - [ ] Workflow CI valid dan hijau saat dijalankan di GitHub Actions.
- **Verification:** Validasi YAML workflow & jalankan seluruh pipeline lokal (`typecheck`, `lint`, `content:check`, `test`, `build`, `test:e2e`).

---

### ISSUE-16: Tambahkan dukungan offline / PWA (P1)
- **Labels:** `type:feat`, `area:perf`, `priority:P1`
- **Depends on:** `ISSUE-12`
- **Tujuan:** Memungkinkan pengguna membaca kembali bacaan sholat saat koneksi terputus (FR-16).
- **File Terkait:**
  - `[MODIFY]` `package.json`, `vite.config.ts`
  - `[NEW]` `public/manifest.webmanifest` (plus ikon PWA SVG/PNG)
- **Langkah Implementasi:**
  1. Tambahkan `vite-plugin-pwa` (atau service worker Workbox precache) untuk menyimpan aset statis, font self-hosted, dan HTML prerendered.
  2. Tambahkan `manifest.webmanifest` berbahasa Indonesia (`name: "Makna Sholat"`).
- **Acceptance Criteria:**
  - [ ] Halaman `/`, `/bacaan/al-fatihah`, dan `/tentang` tetap terbuka saat mode Offline di DevTools.
- **Verification:** `npm run build` dan uji mode Offline di `npm run preview`.

---

### ISSUE-17: Dokumentasi rilis, audit Lighthouse, dan rilis `v1.0.0`
- **Labels:** `type:docs`, `area:infra`, `priority:P0`
- **Depends on:** `ISSUE-13`, `ISSUE-15`
- **Tujuan:** Menyiapkan dokumentasi proyek, memverifikasi target Lighthouse mobile `≥ 95`, membersihkan `legacy-prototype/` (jika sudah tidak diperlukan), dan menandai rilis `v1.0.0`.
- **File Terkait:**
  - `[NEW]` `README.md`, `CHANGELOG.md`, `LICENSE`
  - `[MODIFY]` `package.json` (naikkan versi ke `1.0.0`), `PRD.md` (opsional: catat migrasi stack ke React.js)
- **Langkah Implementasi:**
  1. Tulis `README.md` (cara menjalankan `dev`, `build`, `content:check`, `test`, `test:e2e`, dan struktur folder).
  2. Tulis `CHANGELOG.md` untuk rilis `1.0.0` dan `LICENSE` (MIT untuk kode sesuai PRD D-05).
  3. Jalankan audit Lighthouse mobile pada hasil `npm run preview` untuk `/`, `/bacaan/al-fatihah`, dan `/tentang`: pastikan Performance, Accessibility, Best Practices, dan SEO masing-masing `≥ 95`.
  4. Hapus `legacy-prototype/` jika perbandingan side-by-side sudah selesai disetujui.
- **Acceptance Criteria:**
  - [ ] Lighthouse mobile `≥ 95` di keempat kategori.
  - [ ] `npm run content:check -- --strict` dan seluruh CI check hijau.
  - [ ] Versi `1.0.0` tercatat di `package.json` dan `CHANGELOG.md`.
- **Verification:** `npm run typecheck && npm run lint && npm run content:check -- --strict && npm test && npm run build && npm run test:e2e`
