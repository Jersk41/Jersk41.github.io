---
title: Infrastruktur Docker Swarm tiga node
summary: Deployment inti platform SaaS multi-tenant di cluster Docker Swarm tiga node: Traefik, PostgreSQL, MinIO, dan GitLab CI. Intinya, memilih aplikasi mana yang lewat PgBouncer setelah pemasangan pertama membuat satu aplikasi produksi crash.
order: 2
---

Saya merancang deployment dan konfigurasi inti sebuah platform SaaS multi-tenant di cluster Docker Swarm tiga node: routing, database, penyimpanan objek, dan CI/CD. Di tim tiga orang, peran saya backend dan platform, dengan sebagian pekerjaan DevOps. Cerita utamanya adalah bagaimana saya memutuskan aplikasi mana yang lewat PgBouncer dan mana yang tidak.

## Arsitektur

[Teks menunggu: diagram arsitektur]

Traefik meneruskan lalu lintas ke aplikasi dan membaca konfigurasi routing dari Redis. Aplikasi menyimpan berkas di MinIO dan mengakses PostgreSQL lewat dua jalur: langsung, atau lewat PgBouncer untuk sebagian aplikasi yang perlu pooling. Seluruh layanan diamati oleh stack observability.

## PgBouncer: memilih aplikasi mana yang lewat pooler

Awal Juni 2026 saya memasang PgBouncer dengan transaction pooling sebagai pintu masuk PostgreSQL untuk stack Swarm. Mode ini mengembalikan koneksi ke pool setiap transaksi, sehingga prepared statement bawaan PDO bisa hilang di tengah jalan. Di produksi, aplikasi crash karena itu, dan sehari setelah pemasangan container produksi saya arahkan kembali langsung ke database.

PgBouncer lalu dipisah ke stack sendiri untuk sebagian aplikasi yang memang perlu pooling agar tetap muat dengan infrastruktur yang ada. Aplikasi yang lewat pooler butuh dua penyesuaian di sisi aplikasi: emulasi prepared statement dan paket kompatibilitas Laravel. Migrasi tetap lewat jalur langsung ke database.

Alternatifnya adalah mengarahkan aplikasi itu ke PgBouncer dengan mode pooling selain transaction. Itu mungkin, tetapi tidak semua aplikasi boros koneksi, jadi saya memilih jalur langsung untuk yang tidak perlu dan membatasi biaya kompatibilitas hanya pada yang perlu.

Setelahnya saya menyetel batas koneksi dan timeout pool secara bertahap, lalu menambah exporter, alert antrean klien, dan dashboard jam sibuk.

## Traefik, MinIO, dan CI/CD

**Traefik.** Traefik menangani routing dan TLS di depan semua layanan, dengan integrasi Cloudflare. Beberapa layanan butuh wildcard subdomain dan domain dinamis, jadi konfigurasi routing disimpan di Redis sebagai provider Traefik, bukan di berkas statis. Domain bisa ditambah atau diubah tanpa menyentuh berkas konfigurasi. Sinkronisasi real-time itu butuh notifikasi key diaktifkan di Redis.

**MinIO.** MinIO menyediakan penyimpanan objek yang kompatibel dengan S3 untuk berkas aplikasi. Bagian saya: layanan di Swarm, dokumentasi, serta perbaikan TLS dan pengaturan URL server dan browser, termasuk header protokol dari proxy, supaya tautan berkas benar di belakang Traefik. Konsol dibuka lewat port terpisah, bukan lewat routing Traefik.

**CI/CD.** GitLab CI memvalidasi konfigurasi di semua branch selain main, dan men-deploy lewat SSH dari main. Kerangka awalnya dibuat rekan tim. Saya menyempurnakannya: tahap validasi konfigurasi, dan menghapus aturan merge request yang membuat pipeline tertahan di satu runner.

**Observability.** Stack log, metrik, dan trace yang saling terhubung saya kembangkan di atas fondasi Prometheus dan Grafana dasar dari rekan tim. Ceritanya ada di [studi kasus terpisah](/id/case-studies/observability).

## Batasan

- Observability terpasang di cluster utama tiga node ini, belum di server lain.
- Konfigurasi high availability baru berupa blueprint dan playbook awal di lingkungan lab. Dampak failover pooler terhadap lama gangguan belum diukur.
- Keputusan soal PgBouncer didasarkan pada crash di produksi dan batas kapasitas, bukan benchmark. Saya tidak punya angka sebelum dan sesudah, jadi tidak saya klaim.

## Hosting RDM

Operasional hosting Rapor Digital Madrasah, aplikasi gratis dari pemerintah. Panel pengelolanya dikembangkan rekan setim. Bagian saya: provisioning Ansible, plugin become untuk sudo-rs, dan backup terjadwal ke MinIO yang melengkapi backup tenant di panel.
