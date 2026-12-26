# Silvanova

Fondasi aplikasi portfolio pribadi **Silvana Ovarista** (`Web Developer`), dibangun dengan Next.js App Router, React, TypeScript (`strict`), dan Tailwind CSS untuk deployment di Vercel.

## Versi & Prasyarat

- **Node.js**: Diuji pada Node `26` (`v26.5.0`); kompatibel dengan Node `>=20.9.0` (syarat Next.js `16.5.3`) dan disarankan Node LTS yang didukung (`>=24` untuk ESLint 10).
- **Package Manager**: `pnpm@12.31.0` (dikunci di `packageManager` dalam `package.json`).
- **Stack Utama**:
  - `next`: `16.5.3` (App Router, Turbopack)
  - `react` / `react-dom`: `19.3.1`
  - `tailwindcss`: `4.3.3` (`@tailwindcss/turbopack`)
  - `typescript`: `^5` (`strict: true`)
  - `eslint`: `^10` (flat config + `eslint-config-next` + `eslint-config-prettier`)
  - `prettier`: `3.10.3`

Tidak dibutuhkan akun layanan eksternal maupun environment variable pada Phase 1.

## Menjalankan dari Clone Bersih

```powershell
pnpm install --frozen-lockfile
pnpm dev
```

Buka `http://localhost:3000` di browser.

## Perintah Verifikasi

| Perintah            | Fungsi                                                                       |
| ------------------- | ---------------------------------------------------------------------------- |
| `pnpm dev`          | Menjalankan server pengembangan lokal                                        |
| `pnpm build`        | Membangun aplikasi produksi (Vercel-ready)                                   |
| `pnpm start`        | Menjalankan hasil build produksi secara lokal                                |
| `pnpm lint`         | Menjalankan `eslint . --max-warnings=0`                                      |
| `pnpm typecheck`    | Menjalankan `next typegen && tsc --noEmit`                                   |
| `pnpm format`       | Memformat berkas proyek dengan Prettier                                      |
| `pnpm format:check` | Memeriksa format Prettier tanpa mengubah berkas                              |
| `pnpm check`        | Menjalankan `lint`, `typecheck`, dan `format:check` berurutan tanpa auto-fix |

## Struktur Proyek (Phase 1)

```text
.
├── AGENTS.md
├── .agents/skills/
│   ├── project-architecture/SKILL.md
│   ├── ui-design/SKILL.md
│   ├── content-management/SKILL.md
│   └── code-review/SKILL.md
├── docs/
│   ├── architecture.md
│   ├── design-brief.md
│   └── progress.md
├── src/
│   ├── app/
│   │   ├── (professional)/page.tsx
│   │   ├── globals.css
│   │   └── layout.tsx
│   └── content/
│       └── profile.ts
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── pnpm-lock.yaml
└── tsconfig.json
```

Lihat [docs/architecture.md](docs/architecture.md) untuk peta target pertumbuhan fase berikutnya, [docs/design-brief.md](docs/design-brief.md) untuk arah visual, dan [docs/progress.md](docs/progress.md) untuk catatan progres aktual.

## Pemakaian Workspace Skills

Empat skill lokal tersedia di `.agents/skills/` dan dipanggil sesuai jenis pekerjaan:

- `project-architecture` — _"Gunakan skill `project-architecture` untuk merancang struktur route `/projects` dan komponen `SelectedWork`."_
- `ui-design` — _"Gunakan skill `ui-design` untuk membuat token warna ivory/plum dan midnight/lavender serta menguji aksesibilitasnya."_
- `content-management` — _"Gunakan skill `content-management` untuk memodelkan data proyek Majadigi dan relasinya dengan pengalaman SEAL."_
- `code-review` — _"Gunakan skill `code-review` untuk mengaudit perubahan sebelum kita lanjut ke fase berikutnya."_
