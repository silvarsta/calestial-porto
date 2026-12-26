# Silvanova — Architecture Guide

Dokumen ini mendefinisikan struktur aktual Phase 1, peta pertumbuhan target untuk fase berikutnya, serta aturan batas komponen dan arah impor proyek portfolio pribadi **Silvana Ovarista** (`silvanova`).

## 1. Struktur Aktual (Phase 1)

Pada Phase 1 hanya direktori yang memiliki fungsi nyata yang dibuat:

```text
silvanova/ (root: D:\Project\Portofolio\calestial-porto)
  AGENTS.md
  .agents/skills/
    project-architecture/SKILL.md
    ui-design/SKILL.md
    content-management/SKILL.md
    code-review/SKILL.md
  docs/
    architecture.md
    design-brief.md
    progress.md
  src/
    app/
      layout.tsx
      globals.css
      (professional)/
        page.tsx
    content/
      profile.ts
  README.md
  package.json
  pnpm-lock.yaml
```

- `src/app/layout.tsx` menangani `<html>`, `<body>`, metadata global, dan impor `globals.css`.
- `src/app/(professional)/page.tsx` adalah satu-satunya pemilik rute `/` sebagai Server Component dan membaca data bertipe dari `src/content/profile.ts`.
- `src/content/profile.ts` menyimpan data profil bertipe tanpa JSX.

## 2. Peta Target Pertumbuhan (Jangan Dibuat Sebelum Dibutuhkan)

Struktur berikut adalah panduan saat proyek berkembang dari Phase 2 hingga Phase 6:

```text
src/
  app/
    (professional)/page.tsx                → /
    (professional)/projects/page.tsx       → /projects
    (professional)/projects/[slug]/page.tsx
    creative/page.tsx                      → /creative
    admin/                                 → fase akhir
  features/
    professional/hero/
    professional/selected-work/
    projects/
      components/
      model.ts
      queries.ts
    creative/constellation/
  components/
    ui/                                    → primitive lintas fitur
    shared/                                → komponen domain lintas mode
    celestial/                             → ornamen yang dipakai ulang
  content/                                 → data lokal bertipe
  lib/                                     → utilitas/integrasi lintas fitur
  styles/                                  → token dan tema bila dibutuhkan
public/
  images/projects/
  images/profile/
  decorations/
```

## 3. Contoh Alur Komposisi & Query Seam

Saat daftar karya terpilih dibangun pada fase berikutnya, komposisi mengikuti alur satu arah:

```text
src/app/(professional)/page.tsx
  → SelectedWork (src/features/professional/selected-work/)
    → ProjectPreview (src/features/projects/components/project-preview.tsx)
```

- `src/features/projects/queries.ts` menjadi **satu pintu baca proyek** untuk Professional Mode (`/`, `/projects`, `/projects/[slug]`) maupun Creative Mode (`/creative`).
- Pada fase awal (Phase 3–4), `queries.ts` membaca dari modul data lokal bertipe di `src/content/`.
- Pada fase akhir (Phase 6), implementasi di dalam `queries.ts` dapat berpindah ke Supabase tanpa mengubah komponen tampilan (`SelectedWork`, `ProjectPreview`, maupun komponen Creative Mode).
- Jangan membangun abstraksi repository generik sebelum kebutuhan konkretnya hadir.

## 4. Konvensi Batas Komponen & Impor

1. **Kepemilikan & arah impor**:
   - `src/app/` hanya mengurus routing, metadata, dan komposisi tingkat halaman.
   - Kode yang spesifik untuk satu fitur ditempatkan di dekat fitur tersebut (`src/features/<fitur>/`).
   - Pindahkan ke `src/components/ui/`, `src/components/shared/`, atau `src/components/celestial/` hanya jika benar-benar dipakai lintas fitur atau lintas mode.
   - Hindari duplikasi folder paralel seperti `components/projects` dan `features/projects/components`.
   - Komponen shared tidak boleh mengimpor halaman (`app/`) atau fitur spesifik (`features/`).
2. **Penamaan & ekspor**:
   - Folder dan file reguler: `kebab-case` (mis. `project-preview.tsx`).
   - Komponen React: `PascalCase` (mis. `ProjectPreview`).
   - Hook: `useXxx`.
   - File khusus Next.js mengikuti konvensi resmi (`layout.tsx`, `page.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`).
   - Gunakan named exports sebagai standar, kecuali kontrak Next.js atau alat konfigurasi memerlukan default export.
   - Hindari barrel files (`index.ts`) dan impor melingkar yang tidak perlu.
3. **Server vs. Client Components**:
   - Server Components adalah default.
   - Tempatkan `'use client'` pada batas interaksi terkecil yang membutuhkannya.
   - Jangan menjadikan `layout.tsx` atau seluruh halaman sebagai Client Component hanya demi tombol, tema, atau efek kursor.
   - Isolasi akses API browser dan bersihkan event listener, timer, observer, serta animasi pada cleanup.
4. **Panduan ukuran modul (fleksibel)**:
   - Komposisi page: ~30–80 baris.
   - Komponen bermakna: ~50–150 baris.
   - Saat modul UI mendekati ~200 baris logika/JSX, tinjau pemisahan berdasarkan tanggung jawab, state, pengujian, atau pemakaian ulang. Bila tetap panjang, jelaskan alasannya saat review. Ini panduan, bukan batas build. Data murni, berkas generated, dan konfigurasi dinilai terpisah.
5. **Kualitas kode & keamanan data**:
   - Hindari `any` tanpa alasan, non-null assertion sembarang, suppressions massal, duplikasi konten, dan file `utils.ts` serba guna.
   - CSS spesifik fitur tetap dekat dengan fiturnya.
   - Jangan mencampur HTML panjang ke dalam data konten dan jangan menyuntikkan HTML dari CMS langsung ke DOM.
   - Hanya data publik yang masuk ke client; rahasia dan akses administratif tetap di server dengan otorisasi di setiap operasi sensitif.
