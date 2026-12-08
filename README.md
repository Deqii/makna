# Makna Sholat

Situs statis berbahasa Indonesia yang menjelaskan makna bacaan dalam sholat, dari doa iftitah sampai salam. Setiap bacaan disajikan dengan teks Arab, transliterasi latin, arti, dan penjelasan singkat, dalam tampilan yang tenang dan nyaman dibaca di ponsel maupun desktop.

Tanpa akun, tanpa iklan, dan tanpa pelacakan pribadi.

## Fitur

- 11 bacaan berurutan (iftitah sampai salam) dengan teks Arab, latin, arti, dan penjelasan.
- Navigasi langkah sebelumnya/berikutnya serta pemilih ayat untuk bacaan tertentu.
- Mode latihan: sembunyikan latin dan arti, lalu ungkap per bagian.
- Tombol salin untuk menyalin Arab + latin + arti sekaligus.
- Tema terang, gelap, dan sepia; pengaturan ukuran teks Arab yang tersimpan di `localStorage`.
- Aksesibel sesuai WCAG 2.2 AA, dengan dukungan tanpa JavaScript melalui halaman yang diprerender.
- Dukungan offline / PWA: aset dan halaman disimpan lewat service worker (Workbox precache).

## Teknologi

- [React 18](https://react.dev/) + TypeScript, dibangun dengan [Vite](https://vitejs.dev/)
- [React Router](https://reactrouter.com/) untuk navigasi
- [Zod](https://zod.dev/) untuk validasi skema konten
- [Vitest](https://vitest.dev/) + [Testing Library](https://testing-library.com/) untuk unit test
- [Playwright](https://playwright.dev/) + [axe](https://github.com/dequelabs/axe-core) untuk E2E dan audit aksesibilitas
- [Workbox](https://developer.chrome.com/docs/workbox) untuk service worker PWA
- Font self-hosted via [`@fontsource`](https://fontsource.org/)

## Prasyarat

- Node.js 22+
- npm

## Menjalankan

```bash
npm ci
npm run dev
```

Buka alamat yang ditampilkan Vite (biasanya `http://localhost:5173`).

## Skrip

| Skrip | Deskripsi |
| --- | --- |
| `npm run dev` | Menjalankan server pengembangan |
| `npm run build` | Typecheck, build client, build SSR, prerender rute, dan generate service worker PWA |
| `npm run preview` | Menyajikan hasil build untuk dicek lokal |
| `npm run typecheck` | Memeriksa tipe TypeScript (`tsc --noEmit`) |
| `npm run lint` | Menjalankan ESLint |
| `npm run content:check` | Memvalidasi data konten dan kunci integritas teks Arab (tambahkan `--strict` di rilis) |
| `npm test` | Menjalankan unit test (Vitest) |
| `npm run test:e2e` | Menjalankan E2E dan audit aksesibilitas (Playwright) |

## Struktur Proyek

```text
src/
  components/   Komponen UI (navbar, kartu bacaan, rail langkah, dsb.)
  context/      Konteks preferensi pengguna
  data/         Data 11 bacaan + skema validasi
  hooks/        Hook (meta dokumen, reduced motion, reveal)
  pages/        Halaman Beranda, Bacaan, Tentang, 404
  styles/       Token desain, gaya global, animasi
  seo.ts        Metadata SEO dan URL kanonik
scripts/
  content-check.ts  Validasi konten + kunci hash teks Arab
  prerender.ts      Prerender rute statis ke HTML
  generate-sw.ts    Generate service worker Workbox
tests/e2e/      Skrip Playwright + axe
public/         Manifest PWA dan ikon
```

## Konten

Data bacaan berada di `src/data/bacaan/` dan divalidasi oleh `src/data/schema.ts`. Integritas teks Arab dijaga lewat hash di `scripts/arabic-lock.json`; `npm run content:check` akan gagal bila teks Arab berubah tanpa memperbarui kunci (`--update-lock`) atau bila ada bacaan yang belum berstatus `terbit` (mode `--strict`).

## Pengujian dan CI

Setiap push ke `main` dan pull request dijalankan otomatis di GitHub Actions: `typecheck`, `lint`, `content:check`, unit test, build, dan E2E. Lihat `.github/workflows/ci.yml`.

## Lisensi

Kode berlisensi [MIT](LICENSE). Lisensi konten (teks Arab, terjemahan, rujukan) ditentukan terpisah sesuai sumber masing-masing.
