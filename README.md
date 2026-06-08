# Erhand Nurative - Enterprise ERP Architecture

## 🏗 Directory Structure (Strict Hierarchy)
All UI logic resides within `/app/components`. Logic is decoupled from routes.

- **`/app/components/core`**: Singleton services, session logic, and global server-side configs.
- **`/app/components/shared`**: 
    - `/components`: Atomic UI primitives (e.g., shadcn/UI).
    - `/widgets`: Global functional UI blocks (e.g., `Navigation`).
    - `/store`: Global state (e.g., `ui.ts` for toast/modal).
- **`/app/components/features/[feature-name]`**: Modular domain logic.
    - `services.server.ts`: Firestore CRUD & Business logic.
    - `store.ts`: Zustand state management.
    - `/widgets`: Feature-specific UI. **Must include README.md**.
- **`/app/routes`**: "Thin" glue code. Max 150 lines.

## 💾 Firestore Data Schema (Zygote Standard)
**Global Contract**: Every document MUST have:
- `id: string`
- `created_on: timestamp`
- `modified_on: timestamp`
- `deleted: boolean` (Soft-delete only)

## 🛠 Core Layer (`app/components/core`)
### APIProvider Builder
Used for executing API requests with built-in retry logic, timeout handling, and standardized error parsing.
```ts
await APIProvider(session).Endpoint("POST", "action", "table").Data(payload).Result()
```

## 🔐 Security & Auth
- **Auth**: Firebase Auth + `route-guard.tsx`.
- **Encryption**: `crypto-js` via `app/utils/crypto.ts` for URL params.
- **Middleware**: Interceptor pattern for Auth, Telemetry, and Cache.

## 🤖 AI Agent Rules
### Widget Indexing
**MANDATORY**: Before creating new UI, AI MUST:
1. Scan `/app/components/shared/widgets/README.md`.
2. Scan `/app/components/features/[feature]/widgets/README.md`.

**Widget README Format**:
```markdown
### Widget: [WidgetName]
- File: `[FileName].tsx`
- Function: [Short description]
- Props: `[PropName]: [Type]`
```

## 🎨 Branding & Styling Standards (OKLCH)
Kami menggunakan ruang warna **OKLCH** untuk memastikan tingkat kecerahan yang seragam dan aksesibilitas yang unggul di mode terang maupun gelap.

| Variable | Fungsi | Konteks |
| :--- | :--- | :--- |
| `background` | Halaman Utama | Latar belakang dasar aplikasi. |
| `foreground` | Teks Utama | Konten teks primer pada seluruh UI. |
| `primary` | Aksi Utama | Tombol CTA (e.g., "Masuk", "Daftar", "Kirim"). |
| `secondary` | Aksi Kedua | Elemen dekoratif atau tombol sekunder. |
| `accent` | Sorotan | Hover states dan elemen interaktif ringan. |
| `muted` | Konten Halus | Teks keterangan, placeholder, dan border pasif. |
| `destructive` | Bahaya | Pesan error, aksi hapus, atau status kritis. |

## 🌐 Migrasi Bahasa Indonesia (Selesai)
Sesuai standar operasional proyek, seluruh antarmuka pengguna (User Interface) telah menggunakan **Bahasa Indonesia**.
- **Logika Internal**: Kode, variabel, fungsi, dan data internal tetap menggunakan Bahasa Inggris.
- **Label & Konten**: 100% Bahasa Indonesia untuk Komponen UI (Button, Menu, Placeholder, Notification).

## 🚀 Stack Teknologi Terbaru
- **Framework**: [React Router 7](https://reactrouter.com/) (Remix-based) dengan Vite.
- **Database**: [Google Firebase](https://firebase.google.com/) (Firestore & Auth).
- **State Management**: [Zustand](https://github.com/pmndrs/zustand) untuk Global UI & Feature state.
- **Animasi**: [Motion](https://motion.dev/) untuk transisi mulus dan feedback interaktif.


