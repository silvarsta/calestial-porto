# Silvanova — Design Brief (Untuk Fase Berikutnya)

Dokumen ini merangkum arah visual, pengalaman pengguna, dan batasan desain untuk Phase 2 dan seterusnya. Tidak ada desain UI final yang diimplementasikan pada Phase 1.

## 1. Identitas & Tujuan Pengunjung

- **Nama kerja**: Silvanova
- **Pemilik**: Silvana Ovarista — Web Developer dengan pengalaman pada frontend, CMS, machine learning, dan NLP.
- **Kejelasan utama**: Pengunjung harus langsung mengetahui siapa Silvana Ovarista, cara melihat karya/proyek, cara mengunduh CV, dan cara menghubunginya.

## 2. Urutan Mode, Tema & Data

- **Professional Mode** di `/` dibangun lebih dulu (Phase 3), diikuti **Creative Mode** di `/creative` (Phase 4).
- Pilihan **mode** (Professional vs. Creative) dan pilihan **tema** (light vs. dark) bersifat **independen**.
- Kedua mode menggunakan sumber data proyek yang sama (`src/features/projects/queries.ts`).
- Database dan dashboard admin dikerjakan paling akhir (Phase 6).

## 3. Arah Estetika Professional Mode

- Komposisi **editorial asimetris** yang mengutamakan keterbacaan dan karya.
- Perpaduan tipografi **serif** dan **sans-serif** (pilihan font final ditentukan pada Phase 2).
- Foto cutout untuk profil bila aset terverifikasi tersedia.
- Arah palet:
  - Terang: **ivory / plum**
  - Gelap: **midnight / lavender**
- Nama font, token warna final, skala spasi, dan aset menunggu Phase 2 (Design System).

## 4. Aksen Celestial 2.5D & Hal yang Dihindari

- **Pertahankan**: benang merah konstelasi dari portfolio sebelumnya dalam bentuk aksen 2.5D yang terukur—fragmen konstelasi, kristal prismatik, aurora lembut, dan jejak meteor.
- **Hindari**:
  - Tampilan radial berulang, foto di dalam orbit, dan logo berputar.
  - Layout kaku/kotak seragam yang mematikan ritme editorial.
  - Elemen sci-fi HUD dan penghitung/statistik palsu.
  - Pelebaran tema ke bunga, maskot, scrapbook, atau dekorasi acak.
- **Aturan lapisan**: Dekorasi tidak boleh menutupi konten atau menangkap klik (`pointer-events-none`, `aria-hidden="true"`).

## 5. Prioritas Karya (Contoh Arah Visual)

Dahulukan karya dengan komposisi editorial yang bervariasi ukurannya:

- **Majadigi**: presentasi layered desktop.
- **NutriMate**: presentasi portrait mobile.
- **IndoLegal AI**: studi kasus lebar dengan jaringan konstelasi sebagai aksen.

> **Batas integritas**: Contoh di atas adalah arah visual. Jangan mengarang angka hasil, klaim kontribusi, testimoni, atau tangkapan layar palsu. Gambar konsep harus dibedakan secara jelas dari dokumentasi asli.

## 6. Navigasi, Aksesibilitas & Performa

- Navigasi harus jelas dengan teks permanen (bukan ikon misterius tanpa label).
- Pertahankan scroll normal dan urutan DOM yang logis pada layar kecil (`360px`) hingga desktop (`1440px`).
- Pastikan aksesibilitas keyboard penuh, kontras memadai di kedua tema, dan target sentuhan yang nyaman.
- Animasi bersifat opsional (`prefers-reduced-motion`) dan tidak pernah menjadi prasyarat untuk membaca konten.
- Jaga jalur utama `/` tetap ringan; muat aset Creative Mode secara malas (lazy) hanya saat `/creative` dibutuhkan.
