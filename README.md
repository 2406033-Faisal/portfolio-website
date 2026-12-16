# Portfolio Website — Isal (`2406033-Faisal`)

Aplikasi web portofolio personal modern yang dikembangkan menggunakan **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **shadcn/ui**, dan **Motion**, serta di-*deploy* ke platform cloud **Vercel** sebagai luaran Praktikum Pemrograman Web (IFRWP5151).

* **Live Deployment (Vercel):** https://cecepfaisal.vercel.app/
* **Repositori GitHub:** [https://github.com/2406033-Faisal/portfolio-website](https://github.com/2406033-Faisal/portfolio-website)

---

## 1. Fitur Utama Aplikasi

* **Navbar & Tautan Profil GitHub:** Bilah navigasi *sticky* berisi identitas merek (`Faisal.dev`) dan tombol pintasan `GitHub Profil` menuju repositori GitHub pengembang.
* **Hero Section & Efek Visual Interaktif:** Menampilkan identitas pengembang (`Cecep Faisal Ahmad` — Teknik Informatika, Institut Teknologi Garut), tautan cepat ke bagian proyek (`Lihat Karya Proyek`) serta tombol kontak langsung (`Hubungi Saya` via `mailto:`), dilengkapi efek cahaya `Spotlight` dan partikel kanvas interaktif `SparklesCore`.
* **Daftar Teknologi & Fokus Keahlian:** Menampilkan *badge* teknologi (`Teknologi yang Digunakan`) serta 4 kartu animasi (`Fokus Keahlian & Pengembangan Web`) berbasis `AnimatedCard` (Motion).
* **Etalase Proyek Unggulan & Modal Detail (`Dialog`):** Menampilkan 3 kartu proyek praktikum lengkap dengan deskripsi singkat, label teknologi, serta modal pratinjau interaktif (`Detail Proyek`) yang memuat rincian teknis dan tautan langsung ke repositori GitHub (`Buka di GitHub`).
* **Desain Responsif (*Mobile-First*):** Tata letak adaptif berbasis Tailwind CSS dan komponen shadcn/ui (`@base-ui/react`) yang menyesuaikan ukuran layar desktop maupun perangkat seluler.

---

## 2. Teknologi yang Digunakan (Tech Stack)

* **Framework:** Next.js 16.4.6 (App Router, Turbopack), React 19.3.0, TypeScript 5
* **Styling & Komponen UI:** Tailwind CSS v4, shadcn/ui (`@base-ui/react`, `class-variance-authority`), Lucide React
* **Animasi & Efek Visual:** Motion (`motion`), komponen efek kustom bergaya Aceternity UI (`Spotlight`, `SparklesCore`, `AnimatedCard`, `GlowCard`)
* **Code Quality & Deployment:** ESLint 9 (`eslint-config-next`), Vercel Cloud Platform

---

## 3. Struktur Direktori Proyek

```text
portofolio-website/
├── app/                     # Halaman utama (page.tsx), layout root, dan globals.css
├── components/
│   ├── aceternity/          # Komponen efek visual & animasi (AnimatedCard, GlowCard, SparklesCore, Spotlight)
│   └── ui/                  # Komponen antarmuka shadcn/ui (badge, button, card, dialog)
├── docs/                    # Dokumentasi laporan Black-Box Testing & User Manual
│   ├── screenshots/         # Direktori tangkapan layar antarmuka aplikasi
│   └── LAPORAN_PENGUJIAN_DAN_USER_MANUAL.md
├── lib/                     # Utilitas pendukung (utils.ts)
├── public/                  # Aset statis SVG bawaan
├── .env.example             # Template konfigurasi variabel lingkungan
├── components.json          # Konfigurasi shadcn/ui
├── next.config.ts           # Konfigurasi Next.js 16
├── package.json             # Daftar dependensi dan skrip npm
├── README.md                # Dokumentasi teknis repositori
├── TESTING.md               # Laporan tabel pengujian Black-Box Testing
└── tsconfig.json            # Konfigurasi TypeScript
```

---

## 4. Panduan Instalasi Lokal

1. **Clone repositori ini ke komputer lokal:**
   ```bash
   git clone https://github.com/2406033-Faisal/portfolio-website.git
   cd portofolio-website
   ```

2. **Instal seluruh dependensi proyek:**
   ```bash
   npm install
   ```

3. **Konfigurasi variabel lingkungan (opsional):**
   Salin berkas `.env.example` menjadi `.env.local` apabila ingin menyesuaikan konfigurasi lokal:
   ```bash
   cp .env.example .env.local
   ```

4. **Jalankan server pengembangan:**
   ```bash
   npm run dev
   ```
   Buka browser dan akses `http://localhost:3000`.

5. **Pemeriksaan kode dan *production build* (opsional):**
   ```bash
   npm run lint
   npm run build
   npm run start
   ```
   > **Catatan:** Proses `npm run build` memerlukan akses internet untuk mengunduh font Google (`Geist` dan `Geist Mono`) melalui `next/font/google`.

---

## 5. Dokumentasi Pengujian & Panduan Pengguna

* Laporan ringkas hasil pengujian *Black-Box Testing* tersedia pada berkas [`TESTING.md`](./TESTING.md).
* Laporan pengujian lengkap beserta panduan pengguna (*User Manual*) tersedia pada berkas [`docs/LAPORAN_PENGUJIAN_DAN_USER_MANUAL.md`](./docs/LAPORAN_PENGUJIAN_DAN_USER_MANUAL.md).

---

## 6. Batasan Sistem (System Limitations)

* Konten portofolio, daftar keahlian, dan daftar proyek dikelola secara statis terstruktur di dalam kode sumber (`app/page.tsx`) tanpa panel CMS admin atau koneksi basis data relasional eksternal (MySQL/Prisma).
* Fitur kontak (`Hubungi Saya`) menggunakan tautan protokol `mailto:2406033@itg.ac.id` dan belum dilengkapi formulir kontak berbasis layanan pengiriman email otomatis (SMTP) pada sisi server.
