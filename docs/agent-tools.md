# Silvanova — Agent Skills, Plugins & MCP Reference

Dokumen ini mencatat seluruh custom workspace skills, external skills, existing global plugins, dan konfigurasi MCP pada proyek **Silvanova**, beserta matriks tanggung jawab, resolusi konflik, keterbatasan, pembaruan, dan prosedur rollback Phase 1.5.

## 1. Custom Workspace Skills (Primary — Phase 1)

Keempat skill berikut dibuat pada Phase 1, berada di workspace scope, dan **tidak boleh dihapus, diubah nama, dipindahkan, atau ditimpa** oleh integrasi eksternal.

| Skill                  | Path                                           | Scope     | Mekanisme Aktivasi                 | Status Verifikasi                                            |
| ---------------------- | ---------------------------------------------- | --------- | ---------------------------------- | ------------------------------------------------------------ |
| `project-architecture` | `.agents/skills/project-architecture/SKILL.md` | Workspace | Progressive disclosure (on-demand) | Terdeteksi oleh Antigravity; hash SHA-256 terverifikasi utuh |
| `ui-design`            | `.agents/skills/ui-design/SKILL.md`            | Workspace | Progressive disclosure (on-demand) | Terdeteksi oleh Antigravity; hash SHA-256 terverifikasi utuh |
| `content-management`   | `.agents/skills/content-management/SKILL.md`   | Workspace | Progressive disclosure (on-demand) | Terdeteksi oleh Antigravity; hash SHA-256 terverifikasi utuh |
| `code-review`          | `.agents/skills/code-review/SKILL.md`          | Workspace | Progressive disclosure (on-demand) | Terdeteksi oleh Antigravity; hash SHA-256 terverifikasi utuh |

## 2. External Workspace Skills (Supporting — Phase 1.5)

Dipasang secara selektif dari repositori resmi ke `.agents/skills/` tanpa mengubah `package.json`, `pnpm-lock.yaml`, atau konfigurasi global, serta tanpa memasang hook otomatis maupun skrip eksekusi vendor.

| Skill                         | Source Repository                                                             | Versi / Commit                                          | Lisensi    | Path & Scope                                              | Aktivasi                           | Status Verifikasi                                                                                                                             |
| ----------------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------- | ---------- | --------------------------------------------------------- | ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `impeccable`                  | `https://github.com/pbakaus/impeccable` (`https://impeccable.style/`)         | `v4.13.21` / `db524262c0fb5816e768eb54929d5ff7bcd0b143` | Apache-2.0 | `.agents/skills/impeccable/` (Workspace)                  | Progressive disclosure (on-demand) | Terpasang fisik (51 file: `SKILL.md`, `LICENSE`, `reference/*`); deteksi otomatis Antigravity `PENDING RELOAD`                                |
| `vercel-react-best-practices` | `https://github.com/vercel-labs/agent-skills` (`skills/react-best-practices`) | `v1.0.0` / `18e8440f8e9eebe072fe1617bf19af957e942a97`   | MIT        | `.agents/skills/vercel-react-best-practices/` (Workspace) | Progressive disclosure (on-demand) | Terpasang fisik (76 file: `SKILL.md`, `REFERENCE.md`, `README.md`, `metadata.json`, `rules/*`); deteksi otomatis Antigravity `PENDING RELOAD` |

### Catatan Keamanan Pemasangan External Skills

- **`impeccable`**: Hanya `SKILL.md`, `LICENSE`, dan seluruh playbook `reference/*.md` (termasuk `critique`, `audit`, `polish`, `bolder`, `adapt`, `optimize`, `harden`, `clarify`, `craft-floor`) yang dipasang. File `.agents/hooks.json` (hook otomatis `PostToolUse`/`Stop`), folder `scripts/` (skrip eksekusi lokal), dan `agents/` (definisi Codex/OpenAI) **sengaja tidak dipasang**. Sub-command `animate` ditunda hingga Phase 3.
- **`vercel-react-best-practices`**: Hanya direktori `skills/react-best-practices/` yang dipasang (70 aturan Markdown + metadata, 0 script, 0 hook). Skill Vercel lain (`web-design-guidelines`, `composition-patterns`, `deploy-to-vercel`, dll.) sengaja tidak dipasang.
- **Formatting & Linting**: Folder `.agents/skills/impeccable/` dan `.agents/skills/vercel-react-best-practices/` (serta direktori keluaran sementara `.playwright-mcp/`) ditambahkan secara spesifik ke `.prettierignore` (dan `.playwright-mcp/` ke `.gitignore`) agar artefak sementara dan file vendor upstream tidak mengganggu `pnpm format:check` maupun `git status`. Karena tidak ada file `.js`/`.ts` vendor yang disalin, `eslint.config.mjs` tidak perlu diubah dan quality check proyek tetap 100% penuh.

## 3. Existing Global Plugins & Built-in Skills (Read-Only Audit)

Tidak ada plugin atau konfigurasi global yang diubah pada Phase 1.5.

| Plugin / Sumber              | Path                                                  | Versi    | Scope         | Isi & Mekanisme                                                                                                                                                                                                                 | Relevansi Silvanova                                                       |
| ---------------------------- | ----------------------------------------------------- | -------- | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| `antislop`                   | `~/.gemini/config/plugins/antislop`                   | `4.1.7`  | Global plugin | 7 skills (`antislop`, `antislop-ui`, `antislop-copywriting`, `antislop-code`, `antislop-human`, `antislop-layoutmobile`, `antislop-pixel`), 0 hooks, 0 MCP. Mode default: `ask` (`%APPDATA%\antislop\settings.json` belum ada). | Pendukung filter kualitas UI & copywriting; tidak dimodifikasi/di-update. |
| `figma`                      | `~/.gemini/config/plugins/figma`                      | n/a      | Global plugin | 18 skills + MCP server `figma_figma` aktif.                                                                                                                                                                                     | Opsional jika kelak menggunakan desain Figma.                             |
| `modern-web-guidance-plugin` | `~/.gemini/config/plugins/modern-web-guidance-plugin` | n/a      | Global plugin | 2 skills (`modern-web-guidance`, `chrome-extensions`) + policy file.                                                                                                                                                            | Referensi standar Web API modern saat implementasi HTML/CSS/JS.           |
| `google_maps_platform`       | `~/.gemini/config/plugins/google_maps_platform`       | `1.0.0`  | Global plugin | 1 skill (`google-maps-platform`), 0 MCP.                                                                                                                                                                                        | Tidak relevan untuk portfolio ini; tidak dipanggil.                       |
| Built-in Antigravity Skills  | `~/.gemini/antigravity/builtin/skills/`               | Built-in | Built-in      | 14 skill internal (`agy-customizations`, `plugin`, `generative_ui`, dll.).                                                                                                                                                      | Infrastruktur platform Antigravity.                                       |

## 4. MCP Servers

| Server        | Package / Sumber                                                                     | Konfigurasi                                                                                    | Scope         | Parameter Keamanan                                                                                                                                                                              | Status Verifikasi                                                                                                                  |
| ------------- | ------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------- | ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `playwright`  | `@playwright/mcp@0.0.88` (`https://github.com/microsoft/playwright-mcp`, Apache-2.0) | `.agents/mcp_config.json` & `.agents/plugins/playwright-mcp/mcp_config.json` (+ `plugin.json`) | Workspace     | `--browser chrome --isolated --headless` (profil in-memory, tanpa profil Chrome pribadi, tanpa `--allow-unrestricted-file-access`, tidak diekspos ke jaringan luar, tidak masuk `package.json`) | Protokol stdio & 25 tools + uji 3 viewport **PASSED** via klien MCP langsung; live tool injection Antigravity **`PENDING RELOAD`** |
| `figma_figma` | Plugin global `figma`                                                                | `~/.gemini/config/plugins/figma/mcp_config.json`                                               | Global plugin | Dikelola plugin global (tidak diubah)                                                                                                                                                           | Terdeteksi aktif di sesi Antigravity                                                                                               |

> **Catatan Konfigurasi Workspace Antigravity**: Dokumentasi resmi Antigravity (`agy-customizations/docs/mcp_servers.md` & `plugins.md`) memuat MCP di scope workspace melalui struktur plugin `.agents/plugins/<nama>/` (`plugin.json` + `mcp_config.json`). File `.agents/mcp_config.json` juga disediakan sesuai konvensi portable workspace agar kedua standar terpenuhi tanpa menyentuh `~/.gemini/config/mcp_config.json`.

## 5. Skills yang Ditunda (Hingga Phase 3)

Tidak dipasang pada Phase 1.5 (juga terverifikasi belum terpasang di global maupun workspace):

- `Taste Skill` / `design-taste-frontend`
- `Emil Kowalski Animation Skills`
- `animate` (standalone skill; sub-command `animate` di dalam `impeccable` juga ditahan hingga Phase 3)
- `review-animations`
- `choreograph`
- `Web Design Guidelines` (`vercel-labs/agent-skills`)
- `Composition Patterns` (`vercel-labs/agent-skills`)

## 6. Skill Responsibility Matrix

| Domain Tugas           | Primary (Otoritas Utama) | Supporting (Pendukung)                                                                           | Batas Penting                                                                                                  |
| ---------------------- | ------------------------ | ------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| **Architecture**       | `project-architecture`   | `vercel-react-best-practices`                                                                    | Struktur `src/app`, `src/features`, penamaan file, dan batas komponen mengikuti `project-architecture`.        |
| **UI Implementation**  | `ui-design`              | Existing `antislop` (`antislop`, `antislop-ui`, `antislop-human`, `antislop-layoutmobile`)       | `docs/design-brief.md` adalah arah desain resmi (R-37). Dekorasi `Ethereal Constellation` tetap dipertahankan. |
| **Design Review**      | `ui-design`              | `impeccable` (`critique`, `audit`, `polish`, `bolder`, `adapt`, `optimize`, `harden`, `clarify`) | Tidak melakukan redesign total atau mengubah arah visual tanpa instruksi eksplisit pengguna.                   |
| **Content Management** | `content-management`     | Existing `antislop-copywriting` (opsional untuk bahasa)                                          | Tidak mengarang fakta, angka, testimoni, atau mengubah slug/relasi tanpa izin.                                 |
| **Code Quality**       | `code-review`            | `vercel-react-best-practices`                                                                    | Review mandiri bersifat read-only secara default.                                                              |
| **Browser Testing**    | `Playwright MCP`         | `code-review`                                                                                    | Uji `360x800`, `768x1024`, `1440x900`, console/hydration errors, overflow, dan rendering.                      |

## 7. Analisis & Resolusi Konflik

1. **Anti-Slop (R-01, R-07, R-13, R-19, R-37) vs. `Ethereal Constellation` (`docs/design-brief.md`)**:
   - _Potensi konflik_: Anti-Slop menandai gradient, glow, tekstur latar, dan animasi sebagai warning sign jika tanpa tujuan; R-37 mensyaratkan file arah desain (`DESIGN.md` atau panduan brand eksplisit).
   - _Resolusi_: Anti-Slop v4.1.7 mengklasifikasikan R-01/R-07/R-13/R-19 sebagai **Purpose-Gate** (diizinkan bila ada alasan identitas/hierarki tertulis) dan dosis batasnya (hindari excessive glassmorphism/glow everywhere/endless pulse) justru selaras dengan `docs/design-brief.md`. Saat memakai Anti-Slop, nyatakan `docs/design-brief.md` sebagai arah desain resmi dan tuliskan tujuan identitas `Ethereal Constellation` (R-31).
2. **Anti-Slop R-02 (larangan em dash `—`) vs. `src/app/layout.tsx` Phase 1**:
   - _Temuan_: Metadata title Phase 1 saat ini menggunakan `"Silvana Ovarista — Web Developer"`.
   - _Resolusi_: Source code tidak diubah pada Phase 1.5. Catatan disimpan untuk ditinjau bersama pengguna pada Phase 2/3 (apakah mempertahankan `—` atau mengganti separator menjadi `|` / `-`).
3. **Impeccable vs. `ui-design` dan `antislop`**:
   - _Potensi konflik_: Tumpang tindih audit aksesibilitas/layout, serta Impeccable menyebut `DESIGN.md`/`PRODUCT.md` dan skrip launcher `.agents/skills/impeccable/scripts/impeccable`.
   - _Resolusi_: `ui-design` memegang kendali arah desain & token Silvanova; Impeccable dipakai hanya untuk critique/audit/refinement on-demand sesuai prinsip internalnya _"The brief wins"_ dan _"Refinement preserves; redesign replaces"_. Karena `scripts/` sengaja tidak dipasang, Impeccable berjalan lewat jalur fallback resminya (membaca konteks proyek dan `reference/*.md` langsung) dan memanfaatkan `Playwright MCP` untuk verifikasi browser.
4. **`vercel-react-best-practices` vs. `project-architecture`**:
   - _Potensi konflik_: Aturan umum React/Next.js tidak selalu mengerti konvensi folder spesifik Silvanova.
   - _Resolusi_: `project-architecture` menentukan kepemilikan folder, penamaan, dan struktur fitur; `vercel-react-best-practices` melengkapi optimasi performa (waterfalls, bundle size, RSC serialization, re-render, `useEffect`).
5. **Global Plugin Priority vs. `AGENTS.md`**:
   - _Keterbatasan_: `AGENTS.md` tidak dapat secara teknis mematikan plugin global yang aktif. Konflik yang tidak terselesaikan oleh orkestrasi harus dilaporkan ke pengguna sebelum tindakan apa pun.

## 8. Cara Penggunaan

- **Memanggil skill secara terarah**:
  - _"Gunakan skill `ui-design` bersama `impeccable` (`critique`) untuk mengevaluasi visual hierarchy halaman `/` tanpa mengubah identitas Ethereal Constellation."_
  - _"Gunakan `project-architecture` dan `vercel-react-best-practices` untuk mengevaluasi struktur dan performa `SelectedWork`."_
  - _"Gunakan `Playwright MCP` dan `code-review` untuk menguji responsivitas `360x800`, `768x1024`, dan `1440x900`."_
- **Menjalankan Playwright MCP**: Setelah reload/sesi baru Antigravity (dan memastikan plugin workspace `playwright-mcp` aktif bila diminta UI Plugins), tools `browser_navigate`, `browser_resize`, `browser_snapshot`, `browser_console_messages`, `browser_evaluate`, dan `browser_take_screenshot` tersedia otomatis.

## 9. Keterbatasan yang Diketahui

1. **Pending Reload untuk Skill & MCP Baru**: `impeccable`, `vercel-react-best-practices`, dan plugin workspace `playwright-mcp` baru ditambahkan pada sesi ini sehingga aktivasi live-nya di Antigravity baru dapat diverifikasi setelah reload / memulai percakapan baru.
2. **404 `/favicon.ico` pada `next dev`**: Pengujian browser mencatat 1 network error 404 minor untuk `/favicon.ico` karena scaffold `--empty` Phase 1 belum memiliki favicon. Tidak diperbaiki di Phase 1.5 karena source code/aset aplikasi dilarang diubah; akan ditambahkan di Phase 2.
3. **Cache `npx` saat pertama kali jalan**: Playwright MCP memakai `npx -y @playwright/mcp@0.0.88` agar `package.json` aplikasi tetap bersih. Paket sudah ter-cache lokal pada mesin ini, namun di mesin clone baru dibutuhkan koneksi internet saat pemanggilan pertama.
4. **Batas Ukuran Rules Antigravity**: Setiap file `AGENTS.md` memiliki batas 24 KB (`agy-customizations/docs/rules.md`); jaga `AGENTS.md` tetap ringkas dan pindahkan detail panjang ke `docs/`.

## 10. Cara Memperbarui Integrasi

1. Cek rilis/commit terbaru dari repositori resmi (`pbakaus/impeccable`, `vercel-labs/agent-skills`, `microsoft/playwright-mcp`) di direktori sementara di luar repo.
2. Audit ulang lisensi, diff file, dan pastikan tidak ada hook/script berbahaya baru.
3. Untuk skill: ganti isi `.agents/skills/<nama>/` secara bersih (tetap kecualikan `hooks.json` & `scripts/` Impeccable, dan tetap pertahankan 4 custom skills Phase 1).
4. Untuk Playwright MCP: perbarui versi eksplisit `@playwright/mcp@<versi-baru>` pada `.agents/mcp_config.json` dan `.agents/plugins/playwright-mcp/mcp_config.json`.
5. Catat versi/commit baru di `docs/agent-tools.md` & `docs/progress.md`, lalu jalankan `pnpm check` dan `pnpm build`.

## 11. Cara Rollback Phase 1.5

Jika ingin mengembalikan proyek tepat ke kondisi akhir Phase 1 (tanpa menyentuh 4 custom skills maupun source code aplikasi):

1. Hapus direktori dan file integrasi Phase 1.5:
   - `.agents/skills/impeccable/`
   - `.agents/skills/vercel-react-best-practices/`
   - `.agents/plugins/playwright-mcp/`
   - `.agents/mcp_config.json`
   - `docs/agent-tools.md`
2. Kembalikan 2 baris vendor ignore di `.prettierignore` (`.agents/skills/impeccable/` dan `.agents/skills/vercel-react-best-practices/`).
3. Hapus bagian `AGENT SKILL ORCHESTRATION` dan entri external skill tambahan di `AGENTS.md`, serta bagian Phase 1.5 di `docs/progress.md`.
4. Jalankan `pnpm check` dan `pnpm build` untuk memastikan kondisi bersih.
