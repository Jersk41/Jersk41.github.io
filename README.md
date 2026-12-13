# Jersk41.github.io

Situs portofolio (Vite, React, TypeScript, Tailwind, react-router, Bun). Acuan tampilan: [DESIGN.md](DESIGN.md).

## Perintah

```
bun install
bun run dev            # server pengembangan
bun run lint
bun run check:content  # paritas i18n, data proyek, karakter terlarang
bun run build          # tsc, vite build, lalu prerender rute (scripts/prerender.ts)
bun run preview        # serve dist/ seperti GitHub Pages (tanpa fallback SPA)
bun run test:a11y      # audit axe + tautan langsung, butuh build lebih dulu
```

`test:a11y` memakai Chromium milik Playwright. Jika sudah ada peramban lain: `PW_CHROMIUM=/jalur/ke/chrome bun run test:a11y`.

## Struktur

- `src/i18n/en.json`, `id.json`: semua teks antarmuka. Kedua berkas harus punya kunci yang sama.
- `src/content/case-studies/{en,id}/<slug>.md`: studi kasus per bahasa (front matter: `title`, `summary`, `order`). Jika satu bahasa belum ada, halaman menampilkan bahasa lain dengan catatan.
- `src/data/projects.json`: data proyek netral bahasa, termasuk `repo.public`. Tautan repo hanya aktif bila `public` bernilai `true` dan `url` terisi.
- `src/data/projects.en.json`, `projects.id.json`: teks per bahasa. Nilai `null` menampilkan penanda "teks menunggu".
- `src/data/skills.json`, `contacts.json`: keahlian (dikelompokkan, dikaitkan ke proyek lewat teknologi) dan kontak.

## Rute

Bahasa Inggris di akar (`/`, `/projects/`), Indonesia di `/id` (`/id/projects/`). Build menulis `index.html` per rute dengan `<html lang>`, kanonik, dan `hreflang`; path yang tidak dikenal memakai `404.html`.

## Deploy

Push ke `main` menjalankan `.github/workflows/deploy.yml` (GitHub Pages lewat Actions). CI (`ci.yml`) berjalan di pull request.
