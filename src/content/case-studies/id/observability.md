---
title: Observability Stack untuk Layanan di Docker Swarm
summary: Metrik, log, dan trace yang saling terhubung untuk beberapa aplikasi di cluster Swarm tiga node, sehingga dari gejala sampai perbaikan umumnya 10 sampai 30 menit. Kendala utamanya metrik delta OpenTelemetry yang hilang tanpa pesan error di Prometheus.
order: 1
---

**Konteks.** Platform SaaS multi-tenant berjalan sebagai beberapa stack aplikasi di satu cluster Docker Swarm tiga node. Error produksi umumnya baru diketahui dari laporan pengguna, dan penelusurannya bergantung pada satu orang yang paham infrastruktur.

**Masalah.** Metrik, log, dan trace tidak saling terhubung. Dari sebuah lonjakan error, tidak ada jalur langsung ke log penyebabnya, sehingga diagnosis memakan waktu dan sulit didelegasikan.

**Peran saya.** Stack log, metrik, dan trace ini saya kembangkan di atas fondasi Prometheus dan Grafana dasar dari rekan tim.

**Pendekatan.**

- Satu stack bersama (Grafana, Prometheus, Loki, Tempo) dipakai semua aplikasi. Grafana Alloy mengumpulkan log container serta metrik dan trace OTLP dari aplikasi, sedangkan Prometheus men-scrape Traefik dan exporter infrastruktur secara langsung.
- Identitas service yang seragam lewat OpenTelemetry resource attributes (namespace, nama service, instance, environment), sehingga satu service dapat ditelusuri lintas metrik dan log. Metadata diambil otomatis dari Swarm.
- Dashboard dengan tautan dari metrik ke log yang relevan.
- Alert latensi berbasis rasio P95 terhadap median per service, sehingga ambang tidak perlu disetel manual untuk tiap service.

**Hasil.** Dari gejala sampai perbaikan umumnya 10 sampai 30 menit. Anggota tim frontend dapat menelusuri error dan men-deploy perbaikan sendiri tanpa menunggu tim infrastruktur.

**Tantangan teknis.** Aplikasi mengirim metrik OpenTelemetry dalam bentuk delta, sedangkan Prometheus hanya menerima kumulatif, sehingga metrik tersebut hilang tanpa pesan error. Konversi ditambahkan di pipeline Alloy dan divalidasi di staging sebelum naik ke produksi.

**Batasan.**

- Observability terpasang di cluster tiga node ini, belum di server lain.
- Tautan dari log ke trace saat ini lewat trace_id yang difilter manual, belum di level datasource.

**Stack.** Grafana, Prometheus, Loki, Grafana Alloy, Tempo, OpenTelemetry, Docker Swarm.
