# Silvanova — Design System (Phase 2)

Fondasi sistem desain **Ethereal Constellation** untuk portfolio pribadi **Silvana Ovarista** (`Web Developer`). Seluruh token berada di `src/styles/` dan terintegrasi dengan Tailwind CSS v4 melalui `src/app/globals.css`.

## 1. Palet Warna & Tema

Dua atmosfer warna independen menggunakan CSS custom properties semantik (`data-theme="light"` dan `data-theme="dark"`):

| Token                  | Celestial Pearl (Light) | Midnight Nebula (Dark) | Kegunaan                                          |
| ---------------------- | ----------------------- | ---------------------- | ------------------------------------------------- |
| `--background`         | `#FCFAFC`               | `#0E0E19`              | Kanvas utama                                      |
| `--surface`            | `#F5F0F6`               | `#191825`              | Permukaan panel/section                           |
| `--surface-elevated`   | `#FFFFFF`               | `#242133`              | Elemen terangkat & kontrol interaktif             |
| `--foreground`         | `#302438`               | `#F8F5FC`              | Teks utama (AA+ 14.09:1 / 17.76:1)                |
| `--muted-foreground`   | `#67596F`               | `#BDB4CB`              | Teks pendukung (AA+ 6.25:1 / 9.63:1)              |
| `--primary`            | `#843B64`               | `#E9AEC9`              | Aksi utama & aksen italic (AA+ 7.25:1 / 10.37:1)  |
| `--primary-foreground` | `#FFFFFF`               | `#241625`              | Teks di atas `--primary` (AA+ 7.52:1 / 9.34:1)    |
| `--secondary`          | `#73577C`               | `#C1AFE8`              | Aksen sekunder & label (AA+ 5.98:1 / 9.64:1)      |
| `--accent`             | `#EAE4F5`               | `#272238`              | Latar hover lembut                                |
| `--accent-rose`        | `#F3DFE9`               | `#382538`              | Sentuhan blush / mawar                            |
| `--border`             | `#DFD5E3`               | `#39334A`              | Garis pemisah dekoratif halus                     |
| `--border-strong`      | `#8C7696`               | `#7B6F94`              | Batas kontrol interaktif (non-text ≥3:1)          |
| `--focus-ring`         | `#653DA5`               | `#DAC1FF`              | Indikator fokus keyboard (AA+ 7.31:1 / 11.91:1)   |
| `--decorative-gold`    | `#BE9865`               | `#ECD4A8`              | Aksen dekoratif (khusus dekorasi pada Light Mode) |

### Catatan Aksesibilitas Warna

- Seluruh pasangan teks utama, teks sekunder, `primary`, `secondary`, dan `focus-ring` lulus WCAG AA (`>= 4.5:1`).
- `--border` (`1.37:1` / `1.59:1`) hanya untuk garis pemisah dekoratif; tombol dan `ThemeSelector` memakai `--border-strong` agar batas kontrol interaktif tetap jelas.
- `--decorative-gold` (`2.57:1` pada Light Mode) hanya dipakai untuk ornamen konstelasi/garis bawah dekoratif, bukan teks isi.

## 2. Tipografi (`src/styles/typography.css`)

Di-self-host otomatis oleh `next/font/google` di `src/app/layout.tsx`:

- **Display**: `Instrument Serif` (400 normal & italic) — signature heading `Silvana` (regular) + `Ovarista` (italic accent `--primary`).
- **Body**: `Plus Jakarta Sans` (400, 500, 600, 700).
- **Technical Label**: System Monospace (`12px`, `letter-spacing: 0.08em`).

Kelas fluid `clamp()`:

- `.type-display`: `46px–104px` (`lh 1.02`, `tracking -0.028em`)
- `.type-h1`: `40px–84px` (`lh 1.08`, `tracking -0.02em`)
- `.type-h2`: `32px–68px` (`lh 1.08`, `tracking -0.02em`)
- `.type-h3`: `24px–44px` (`lh 1.24`)
- `.type-h4`: `19px–26px` (`Plus Jakarta Sans 600`)
- `.type-lead`: `17px–20px` (`max-width: 62ch`)
- `.type-body`: `16px–18px` (`lh 1.65`, `max-width: 68ch`)
- `.type-small`: `14px–15.5px`
- `.type-caption`: `12px–14px`
- `.type-label`, `.type-nav`, `.type-button`, `.type-italic-accent`

## 3. Spacing, Layout, Radius & Shadow

- **Spacing base**: `4px` (`--space-1` s.d. `--space-40` = `4px–160px`).
- **Container**: `max-width: 78rem` (`1248px`), gutter `20px` (mobile), `40px` (tablet), `64px` (desktop).
- **Grid responsif**: `4` kolom (mobile) → `8` kolom (tablet) → `12` kolom (desktop).
- **Border radius**: `--radius-sm` (`6px`), `--radius-md` (`10px`, tombol & kontrol), `--radius-lg` (`16px`, swatch & panel), `--radius-xl` (`24px`, material study), `--radius-full` (`9999px` hanya bila diperlukan).
- **Shadow**: `--shadow-subtle`, `--shadow-floating`, `--shadow-hover`, `--shadow-illustration`.

## 4. Motion Tokens (`src/styles/motion.css`)

- Durasi: `--duration-fast` (`150ms`), `--duration-standard` (`250ms`), `--duration-reveal` (`450ms`), `--duration-section` (`650ms`), `--duration-theme` (`400ms`).
- Easing: `--ease-standard` (`cubic-bezier(0.22, 1, 0.36, 1)`), `--ease-smooth` (`cubic-bezier(0.4, 0, 0.2, 1)`).
- Animasi dibungkus `@media (prefers-reduced-motion: no-preference)` dan dinonaktifkan otomatis saat `prefers-reduced-motion: reduce`.

## 5. Manajemen Tema

- Dikelola oleh `next-themes` (`attribute="data-theme"`, `defaultTheme="system"`, `enableSystem`, `storageKey="silvanova-theme"`).
- `src/app/layout.tsx` tetap Server Component (`suppressHydrationWarning` pada `<html>`).
- Client boundary terbatas pada `src/features/theme/theme-provider.tsx` dan `src/features/theme/theme-selector.tsx`.
- `ThemeSelector` memakai `role="radiogroup"` dan `aria-checked`, membedakan pilihan aktif (`selected`) dan tema hasil resolusi OS (`resolved`), dengan target sentuh minimal `44px`.

## 6. Komponen Reusable & Dekorasi Celestial

- **UI Primitives**: `src/components/ui/button.tsx` (`primary`, `secondary`, `ghost`, `min-h-11`), `src/components/ui/text-link.tsx`.
- **Shared Layout**: `src/components/shared/container.tsx`, `src/components/shared/section-heading.tsx`.
- **Celestial 2.5D**: `constellation-fragment.tsx`, `crystal-shard.tsx`, `aurora-background.tsx` — seluruhnya `pointer-events-none` dan `aria-hidden="true"`.
- **Favicon**: `src/app/icon.svg` (konsep diamond + sparkle di atas kanvas Midnight Nebula).

## 7. Akses Design Preview (Development Only)

Route `/design-preview` hanya aktif pada mode development (`process.env.NODE_ENV === "development"`). Pada production build, route mengembalikan **HTTP 404** melalui `notFound()`.

```powershell
pnpm dev
# Buka http://localhost:3000/design-preview
```
