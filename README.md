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
- `src/data/projects.json`: data proyek netral bahasa. `group` bernilai `cmcentre` atau `other`; `compact: true` merender satu baris. `repo.status` bernilai `public`, `private`, atau `unknown`: hanya `public` yang menampilkan badge Open source dan tautan (butuh `url`); sisanya tidak menampilkan apa pun.
- `src/data/projects.en.json`, `projects.id.json`: teks per bahasa. Nilai `null` menampilkan penanda "teks menunggu".
- `src/data/skills.json`: keahlian per grup. Setiap item punya `name` dan, opsional, `projects` (id proyek di `projects.json`) serta `caseStudies` (slug studi kasus). Proyek juga diturunkan otomatis dari tag `technologies`; keduanya digabung tanpa duplikat. `check:content` memeriksa semua rujukan.
- `src/data/contacts.json`: kontak (`cv`, `github`, `linkedin`, `email`). `url: null` berarti belum ada; tampil sebagai penanda hanya di mode pengembangan.

## Penanda teks menunggu

Bagian yang belum ada teksnya ditandai `[Teks menunggu: ...]`. Penanda hanya tampil saat `bun run dev` atau pada build dengan `VITE_SHOW_PENDING=1`; build publik menyembunyikannya (`src/lib/pending.ts`).

```
VITE_SHOW_PENDING=1 bun run build && bun run preview     # pratinjau dengan penanda
EXPECT_PENDING=1 PENDING_OUT=pending.txt bun run test:a11y   # daftar penanda per rute
```

Tanpa `EXPECT_PENDING=1`, `test:a11y` gagal bila ada penanda di build.

## Rute

Bahasa Inggris di akar (`/`, `/projects/`), Indonesia di `/id` (`/id/projects/`). Build menulis `index.html` per rute dengan `<html lang>`, kanonik, dan `hreflang`; path yang tidak dikenal memakai `404.html`.

## Deploy

Push ke `main` menjalankan `.github/workflows/deploy.yml` (GitHub Pages lewat Actions). CI (`ci.yml`) berjalan di pull request.
