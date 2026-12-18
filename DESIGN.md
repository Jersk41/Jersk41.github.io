# DESIGN.md: situs portofolio Jersk41

Dokumen ini adalah acuan tampilan untuk agen dan manusia. Konten dan struktur halaman ada di dokumen terpisah. Kalau ada konflik antara dokumen ini dan selera sesaat, dokumen ini menang.

## Target tampilan

Tenang, padat informasi, bukan dekoratif. Satu warna aksen. Hierarki dibawa tipografi, bukan hiasan.
Tidak ada elemen yang hanya mengisi ruang.
Tema gelap dipertahankan karena pembaca adalah sesama engineer yang akrab dengan dasbor dan terminal.
Bagian ini jadi acuan menilai mana keseragaman yang disengaja dan mana yang slop.

## Arah

Minimalis, gelap, dan terasa seperti dasbor observability yang dirawat: padat informasi, tenang, tanpa hiasan. Pengunjung utamanya adalah perekrut teknis dan engineer yang membaca studi kasus. Tampilan harus membuat tulisan dan bukti kerja mudah dibaca, bukan memamerkan efek.

Yang diambil dari dasbor: panel berbingkai tipis, label kecil bertipe monospace, angka sebagai elemen utama, status dengan warna semantik. Yang tidak diambil: kepadatan berlebihan, grafik palsu, dan meniru tampilan produk tertentu.

## Warna

Satu warna aksen saja (biru). Sisanya netral. Warna semantik di bawah bukan aksen dan tidak dipakai untuk dekorasi.

| Token | Nilai | Pemakaian |
|---|---|---|
| bg | #0c0f12 | latar halaman |
| surface | #12161b | panel, kartu |
| surface-raised | #181d24 | hover, elemen aktif |
| border | #232a33 | bingkai 1px semua panel |
| text | #e6e9ee | teks utama |
| text-muted | #8f99a8 | metadata, keterangan |
| text-secondary | #b4bcc8 | kalimat produk di kartu |
| accent | #6ea8fe | tautan dalam teks berjalan, judul kartu yang bisa diklik, tombol utama, cincin fokus, warna saat hover |
| ok | #4fb286 | status baik |
| warn | #d9a441 | peringatan |
| crit | #d9534f | kritis |

Aturan:
- Aksen dipakai bawaan hanya untuk tiga hal: tautan dalam teks berjalan, judul kartu yang bisa diklik, dan tombol utama (email di hero). Tautan dan tombol lain berwarna fg atau secondary, dan baru memakai aksen saat hover dan fokus.
- Warna semantik (ok, warn, crit) hanya untuk status sungguhan, misalnya penanda "dipakai di produksi". Jangan untuk dekorasi.
- Token crit dan warn dicadangkan untuk status; belum dipakai di antarmuka biasa.
- Situs ini sengaja hanya gelap (tanpa tema terang).
- Tidak ada gradien, tidak ada bayangan lebar, tidak ada glow.
- Kontras teks terhadap latar minimal WCAG AA.

## Tipografi

- Teks: IBM Plex Sans. Metadata, label, angka, kode: IBM Plex Mono. Mono tidak dipakai untuk nama, tautan, navigasi, footer, atau nama keahlian.
- Skala: 13 (label mono), 15 (keterangan), 17 (isi), 22, 30, 42 (judul beranda). Tinggi baris isi 1.65.
- Judul bobot 600, tanpa huruf kapital semua kecuali label mono kecil.
- Lebar kolom baca studi kasus maksimal 68 karakter.

## Tata letak

- Grid 8px. Lebar konten maksimal 960px. Kolom baca studi kasus 720px.
- Beranda dan Kontak: jarak antar bagian besar 96px di desktop dan 64px di ponsel. Ruang kosong adalah bagian dari desain.
- Halaman dalam (Proyek, Studi kasus, Keahlian, Tentang) memakai satu irama: judul halaman ke kalimat pengantar 12px, pengantar (atau judul halaman bila tanpa pengantar) ke grup pertama 48px, judul grup ke kartu pertama 16px, antar grup 48px. Di ponsel jarak 48px menjadi 40px. Semua angka kelipatan 8, kecuali 12px antara judul halaman dan pengantar. Kelas `page-stack` mengatur jarak antar bagian di halaman ini.
- Di halaman Tentang, judul bagian (Pengalaman) mengikuti irama yang sama: 48px dari paragraf di atasnya, 16px ke isi di bawahnya.
- Dirancang mobile first. Semua halaman harus nyaman dibaca di layar ponsel sempit.

## Komponen

- Panel: latar surface, bingkai border 1px, sudut 6px, tanpa bayangan. Judul panel berupa label mono kecil berwarna text-muted di bagian atas.
- Kartu proyek: satu panel per proyek, berisi nama, satu kalimat masalah, deretan penanda teknologi, tautan repo. Judul bagian (h2) ada di luar kartu, bukan di dalam panel. Daftar vertikal, bukan kisi kartu bergambar ikon. Kontribusi kecil ditandai `"weight": "minor"` di data proyek dan tampil sebagai kartu ringkas: tanpa daftar poin, paling banyak dua penanda teknologi, tetap ada nama, periode, kalimat produk, peran, dan tombol produk.
- Kartu proyek cmcentre memakai urutan: nama, satu kalimat tentang produk, peran, poin utama, penanda teknologi. Hanya repo publik yang ditandai (badge Open source dan tautan repositori). Repo privat dan proyek kantor tidak diberi penanda.
- Kartu proyek ringkas di beranda: hanya nama, periode, kalimat produk, dan tombol produk bila ada. Tanpa peran, poin, atau penanda teknologi. Isi lengkap hanya di halaman Proyek. Daftar proyek beranda disimpan di data (`homeFeatured`).
- Kartu studi kasus: seluruh kartu adalah area klik lewat tautan judul yang diperluas (stretched link), satu tautan per kartu. Satu-satunya petunjuk klik adalah ikon panah di kanan, yang bergeser 4px saat hover dan fokus. Tidak ada perubahan latar atau garis bawah judul. Judul tetap berwarna aksen, cincin fokus mengelilingi kartu.
- Varian ringkas (`compact`) hanya di beranda: judul proyek ukuran isi bobot 600, periode mono, tautan produk berupa tautan biasa, bukan tombol.
- Judul bagian beranda (Studi kasus, Proyek) memakai ukuran h2 (30px), bukan h3.
- Tautan "Semua ..." di akhir bagian beranda memakai satu komponen yang sama, dengan ikon panah lucide di belakang teks.
- Penanda teknologi: teks mono 13px dengan bingkai tipis, tanpa warna latar mencolok.
- Ubin angka: angka besar bertipe mono, label kecil di bawahnya. Hanya untuk angka yang benar dan bisa dibuktikan. Jangan pernah mengarang angka.
- Blok kode: latar surface, bingkai border, mono 13px, bisa digulir horizontal.
- Diagram: dibingkai seperti panel, dengan keterangan mono di bawahnya.
- Navigasi: satu baris teks di atas, tanpa hamburger di layar lebar. Di ponsel header dua baris: nama dan pemilih bahasa di baris pertama, navigasi di baris kedua. Urutan fokus keyboard mengikuti urutan desktop (nama, navigasi, bahasa).
- Tautan dalam teks berjalan: warna accent. Tautan lain (daftar, footer, "Semua ...", "Dipakai di"): warna fg atau secondary tanpa garis bawah, lalu accent dengan garis bawah saat hover dan fokus.
- Halaman Keahlian: satu blok per grup, nama keahlian berupa teks isi bobot 600 (bukan mono), baris "Dipakai di" berwarna muted di sebelahnya pada layar lebar.

## Ikon

Pakai satu library ikon yang sudah dipakai situs. Dilarang emoji, panah atau tanda centang yang diketik langsung sebagai karakter, dan karakter dekoratif lain di antarmuka maupun teks.

## Gerak

- Hanya transisi warna dan opasitas, 120 sampai 180 ms.
- Tidak ada animasi mengetik, parallax, atau pengambilalihan scroll.
- Hormati preferensi pengurangan gerak.

## Aksesibilitas

- Cincin fokus terlihat jelas pada semua elemen interaktif, memakai accent.
- Target sentuh minimal 44px.
- Semua gambar dan diagram punya teks alternatif yang bermakna.
- Urutan judul semantik benar di setiap halaman.

## Anti-pola

- Hero dengan gradien ungu-biru, gumpalan melayang, atau teks bergradien.
- Kisi kartu seragam dengan ikon di atas dan tiga baris teks.
- Efek kaca (glassmorphism) dan bayangan berlapis.
- Awan logo teknologi sebagai bukti keahlian. Keahlian dikelompokkan dan dikaitkan ke proyek.
- Angka, grafik, atau metrik karangan.
- Gaya tulisan promosi: "passionate", "solusi inovatif", "end-to-end", kalimat berima tiga.

## Bahasa dan rute

- Bahasa bawaan Inggris di akar domain. Bahasa Indonesia di awalan `/id`, mis. `<domain>/id`, `<domain>/id/projects`.
- Semua halaman punya dua versi dengan struktur sama. Pemilih bahasa ada di navigasi, dan ditandai dengan `hreflang` serta tautan kanonik per bahasa.
- Teks antarmuka disimpan di berkas terjemahan per bahasa, bukan di dalam komponen.
- Studi kasus ditulis sebagai konten terpisah per bahasa, bukan hasil terjemahan otomatis. Jika versi satu bahasa belum ada, tampilkan versi bahasa lain dengan catatan singkat, jangan halaman kosong.
- Preferensi bahasa peramban hanya menyarankan, tidak memaksa pindah rute.

## Aturan teks

Teks adalah bagian terpenting dari situs ini dan paling mudah terdengar seperti buatan AI. Karena itu:

- Teks tidak boleh ditulis dari ruang kosong. Setiap kalimat harus bisa dilacak ke fakta yang dicatat pemilik di dokumen klaim atau studi kasus. Tidak ada fakta, tidak ada kalimat; tinggalkan penanda kosong untuk diisi pemilik.
- Dilarang kalimat tentang cara menulisnya sendiri. Tunjukkan, jangan umumkan.
- Dilarang kata sifat diri dan frasa pemasaran: passionate, inovatif, solusi, end-to-end, seamless, robust, scalable tanpa angka, "membawa ke level berikutnya".
- Dilarang pola tiga serangkai yang berima, pembukaan "Di era...", dan penutup yang meringkas ulang.
- Dilarang tanda hubung panjang sebagai jeda gaya dan titik dua dramatis di judul.
- Kalimat konkret: apa yang dibuat, dengan apa, apa yang rusak, apa yang diubah. Satu fakta per kalimat. Lebih baik pendek dan datar daripada hidup tapi kosong.
- Hormati klaim yang disepakati: "merancang deployment", bukan "membangun cluster"; "memperluas fondasi observability", bukan "membangun dari nol".
- Tanpa nama perusahaan klien, nama rekan, host, atau alamat IP.
- Teks contoh atau pengisi tidak boleh dikirim ke produksi. Tandai dengan jelas saat masih penanda.
- Penanda teks menunggu hanya tampil di mode pengembangan; build publik menyembunyikan bagian yang belum ada teksnya.
- Kalimat yang tidak memuat detail yang hanya diketahui pelakunya belum selesai ditulis.
