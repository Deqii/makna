# Changelog

Semua perubahan penting pada proyek ini dicatat di berkas ini.

Format mengikuti [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), dan proyek ini mengikuti [Semantic Versioning](https://semver.org/lang/id/).

## [1.0.0] - 2026-12-08

Rilis publik pertama Makna Sholat.

### Added

- 11 bacaan sholat berurutan (iftitah sampai salam) dengan teks Arab, latin, arti, dan penjelasan.
- Halaman Beranda, Bacaan, Tentang, dan 404 dengan navigasi langkah dan pemilih ayat.
- Mode latihan untuk menyembunyikan latin dan arti, serta tombol salin Arab + latin + arti.
- Tema terang, gelap, dan sepia; pengaturan ukuran teks Arab; preferensi tersimpan di `localStorage`.
- Prerender statis untuk SEO dan dukungan tanpa JavaScript.
- Dukungan offline / PWA (manifest, ikon, dan service worker Workbox precache).
- Validasi konten dan kunci integritas teks Arab (`content:check`).
- Unit test (Vitest) dan E2E plus audit aksesibilitas WCAG 2.2 AA (Playwright + axe).
- Pipeline CI GitHub Actions dan konfigurasi Dependabot.
- Dokumentasi proyek: README, CHANGELOG, dan lisensi MIT.

### Changed

- Menaikkan versi proyek menjadi `1.0.0`.
- Menghapus `legacy-prototype/` setelah desain final disetujui.

[1.0.0]: https://github.com/Deqii/makna/releases/tag/v1.0.0
