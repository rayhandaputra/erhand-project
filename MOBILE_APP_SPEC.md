# Ringkasan Proyek Erhand Nurative untuk Pengembangan Mobile App (Expo)

File ini dirancang untuk memberikan instruksi kepada tim pengembang mobile atau AI agent dalam membangun aplikasi mobile berbasis **Expo (React Native)** menggunakan pondasi arsitektur dan data yang sudah ada di proyek web ini.

---

## 📱 Visi Mobile App
Aplikasi mobile akan menjadi perpanjangan dari dashboard **Erhand Nurative**, memungkinkan pengguna untuk mengelola proyek, memantau tugas, dan melakukan brainstorming via Gemini AI secara on-the-go.

## 🏗 Struktur Proyek Web (Sebagai Referensi)
Proyek web ini menggunakan **React Router 7** dengan **Arsitektur Zygote**.
- **`/app/constants`**: Menyimpan variabel global (e.g., `brand.ts`).
- **`/app/lib`**: Konfigurasi Firebase dan utilitas inti.
- **`/app/store`**: Manajemen state menggunakan **Zustand**.
- **`/app/services`**: Integrasi pihak ketiga (e.g., Gemini AI).
- **`/app/routes`**: Definisi rute dashboard dan admin.

## 📦 Dependensi Inti (package.json Terpilih)
Dependensi berikut sangat penting untuk dipertahankan atau diadaptasi ke versi React Native:
- **Firebase**: `firebase` (Gunakan `expo-firebase` atau SDK standar).
- **State Management**: `zustand` (Kompatibel 100% dengan React Native).
- **Icons**: `lucide-react` (Gunakan `lucide-react-native`).
- **Animations**: `motion` / `framer-motion` (Gunakan `react-native-reanimated` untuk performa native).
- **Date Handling**: `date-fns`.
- **AI Service**: `@google/generative-ai`.
- **Utilities**: `clsx`, `tailwind-merge`.

## 💾 Skema Data Firestore
Akses data harus konsisten dengan aturan keamanan di `firestore.rules`:
- **Collection `/projects`**: Milik setiap user (`ownerId`).
- **Sub-collection `/projects/{id}/tasks`**: Daftar tugas realtime.
- **Invariants**: Semua dokumen memiliki `createdAt`, `updatedAt`, dan `ownerId`.

---

## 🛠 Panduan Implementasi Expo (Mobile)

### 1. Inisialisasi Proyek
Gunakan [Expo SDK](https://docs.expo.dev/):
```bash
npx create-expo-app ErhandMobile --template blank-typescript
```

### 2. Migrasi State & Services
- Salin logika dari `app/store/useProjectStore.ts` ke proyek mobile. Pastikan mengganti API web Firebase dengan konfigurasi mobile.
- Pastikan `BRAND_NAME` diimpor dari file constants yang sama.

### 3. UI Framework
Gunakan **NativeWind** untuk menjaga konsistensi desain Tailwind CSS:
- Gunakan variabel warna **OKLCH** yang dikonversi ke Hex/HLS untuk React Native.
- Fokus pada komponen atomic di `app/components/shared/components`.

### 4. Navigasi
Gunakan **Expo Router** untuk navigasi berbasis file yang intuitif, mirip dengan struktur `app/routes` di web ini.

### 5. Keamanan
- Pastikan `encryptedParams` diadaptasi untuk mobile jika menggunakan skema deep-linking.
- Gunakan `expo-auth-session` untuk Google Login.

---

## 🔗 Tautan Referensi
- **Expo Documentation**: [https://docs.expo.dev/](https://docs.expo.dev/)
- **Firebase for Expo**: [https://docs.expo.dev/guides/using-firebase/](https://docs.expo.dev/guides/using-firebase/)
- **NativeWind (Tailwind in RN)**: [https://www.nativewind.dev/](https://www.nativewind.dev/)

---
*Dibuat secara otomatis untuk memandu otonomisasi pengembangan Erhand Nurative ecosystem.*
