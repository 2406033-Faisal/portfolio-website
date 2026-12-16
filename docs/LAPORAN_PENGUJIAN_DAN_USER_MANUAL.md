# Laporan Pengujian Black-Box Testing & Panduan Pengguna (User Manual)

**Nama Aplikasi:** Portfolio Website — Isal (`2406033-Faisal`)  
**Repositori GitHub:** https://github.com/2406033-Faisal/portfolio-website  
**Live Deployment:** https://cecepfaisal.vercel.app/  
**Mata Kuliah:** Praktikum Pemrograman Web (IFRWP5151)  
**Modul:** Modul 11 – Pengujian Black-Box Testing & Dokumentasi Sistem  

---

## Bagian A — Laporan Hasil Pengujian Black-Box Testing

### 1. Tujuan Pengujian
Pengujian dilakukan menggunakan metode *Black-Box Testing* untuk memvalidasi kesesuaian masukan (*input*) dan keluaran (*output*) pada seluruh bagian antarmuka aplikasi tanpa memeriksa struktur kode sumber internal, meliputi skenario normal (*Positive Testing*) dan skenario kesalahan/batas (*Negative Testing*).

### 2. Tabel Hasil Eksekusi Pengujian

| Test ID | Fitur Diuji | Skenario & Data Uji | Hasil yang Diharapkan | Hasil Aktual | Status |
| :--- | :--- | :--- | :--- | :--- | :---: |
| **TC-01** | Halaman Utama & Render Antarmuka (`/`) *(Positive Test)* | Mengakses URL `http://localhost:3000/` (atau `https://portfolio-website-red-theta-25.vercel.app`) pada browser. | Halaman merespons HTTP `200`, menampilkan header `Faisal.dev`, hero `Cecep Faisal Ahmad`, 9 *badge* `Teknologi yang Digunakan`, 4 kartu `Fokus Keahlian & Pengembangan Web`, 3 kartu `Proyek Unggulan`, serta footer tanpa error. | Halaman termuat dengan status `200`, seluruh bagian profil, keahlian, proyek, dan komponen visual (`Spotlight`, `SparklesCore`) tampil lengkap. | **PASS** |
| **TC-02** | Navigasi Anchor & Tautan Eksternal Hero/Header *(Positive Test)* | Mengklik tombol `Lihat Karya Proyek` (`#proyek`), tombol `GitHub Profil` di header, dan tombol `Hubungi Saya` (`mailto:2406033@itg.ac.id`). | Halaman menggulir ke bagian `#proyek` tanpa tertutup header (`scroll-mt-24`), tautan `GitHub Profil` terbuka di tab baru (`target="_blank"`), dan tombol `Hubungi Saya` mengarah ke alamat email pengembang. | Gulir anchor `#proyek`, tautan eksternal GitHub, dan tautan `mailto:` berfungsi sesuai atribut masing-masing tombol. | **PASS** |
| **TC-03** | Modal `Detail Proyek` & Tautan Repositori *(Positive Test)* | Mengklik tombol `Detail Proyek` pada salah satu kartu proyek (misal: *Sistem Autentikasi & Proteksi Halaman*), lalu memeriksa isi modal dan tombol `Buka di GitHub`. | Modal `Dialog` terbuka menampilkan judul proyek, deskripsi detail, *badge* teknologi, dan tombol `Buka di GitHub` menuju URL repositori proyek yang sesuai. | Modal `Dialog` terbuka dengan rincian lengkap proyek dan tombol `Buka di GitHub` mengarah ke URL repositori yang benar. | **PASS** |
| **TC-04** | Penutupan Modal `Detail Proyek` Tanpa Aksi Eksternal *(Negative / Boundary Test)* | Saat modal `Detail Proyek` terbuka, menekan tombol tutup (`X`), menekan tombol keyboard `Esc`, atau mengklik area overlay di luar modal tanpa membuka GitHub. | Modal tertutup bersih (`selectedProject` kembali kosong), tidak membuka tab eksternal, dan halaman utama tetap dapat dioperasikan tanpa error. | Modal tertutup rapi di semua cara penutupan dan interaksi halaman utama tetap berjalan normal. | **PASS** |
| **TC-05** | Akses Rute URL Tidak Terdaftar *(Negative Test)* | Mengakses alamat URL yang tidak tersedia pada aplikasi (contoh: `http://localhost:3000/halaman-tidak-ada`). | Aplikasi tidak mengalami *crash* dan mengembalikan respons HTTP `404` dengan halaman informasi **404 Not Found** standar Next.js. | Rute mengembalikan status `404` dan menampilkan halaman `404` secara terkendali tanpa error server. | **PASS** |
| **TC-06** | Akses Anchor Fragment Tidak Terdaftar *(Negative / Edge Case Test)* | Mengakses URL dengan fragment anchor yang tidak ada di halaman (contoh: `http://localhost:3000/#bagian-tidak-ada`). | Halaman utama tetap dirender utuh tanpa error JavaScript atau kerusakan tata letak. | Halaman utama tampil normal tanpa error runtime meskipun ID target fragment tidak tersedia. | **PASS** |
| **TC-07** | Responsivitas Layar (Desktop & Mobile) serta Interaksi Kursor *(Positive Test)* | Membuka aplikasi pada ukuran viewport desktop (`1366x768`) dan mobile (`375x812`), serta menggerakkan kursor di area halaman. | Grid keahlian dan proyek menyesuaikan kolom secara responsif (`grid-cols-1` di mobile, `md:grid-cols-2`/`md:grid-cols-3` di desktop) tanpa *horizontal overflow*, dan kanvas partikel (`pointer-events-none`) tidak menghalangi klik. | Tata letak menyesuaikan ukuran layar desktop maupun mobile tanpa elemen terpotong dan seluruh tombol tetap responsif saat diklik. | **PASS** |

* **Persentase Keberhasilan:** 7 / 7 Test Case **PASS (100%)**

### 3. Catatan Perbaikan & Pemeriksaan Teknis (*Bug Fixing & Verification Log*)
1. **Validasi Linting & TypeScript:** Memastikan seluruh komponen di `app/` dan `components/` (`AnimatedCard`, `SparklesCore`, `Spotlight`, `Dialog`, `Card`, `Badge`, `Button`) lolos pemeriksaan `npm run lint` (ESLint) serta `npx tsc --noEmit` (TypeScript strict mode) tanpa error.
2. **Penanganan Lapisan Efek Partikel & Sticky Header:** Menerapkan `pointer-events-none` pada lapisan efek `Spotlight` dan `SparklesCore` agar animasi kanvas tidak memblokir interaksi klik pengguna, serta menambahkan `scroll-mt-24` pada section `#proyek` agar judul bagian tidak tertutup bilah header saat di-scroll melalui tombol CTA.

---

## Bagian B — Panduan Penggunaan (User Manual)

> **Catatan:** Simpan hasil tangkapan layar (*screenshot*) antarmuka Anda ke dalam folder `docs/screenshots/` sesuai nama berkas di bawah ini sebelum melakukan pengumpulan akhir.

### 1. Mengakses Halaman Beranda & Bagian Hero
1. Buka browser pada komputer atau ponsel, lalu kunjungi [https://portfolio-website-red-theta-25.vercel.app](https://portfolio-website-red-theta-25.vercel.app) (atau `http://localhost:3000` saat menjalankan server lokal).
2. Di bagian atas terdapat bilah navigasi (`Faisal.dev`) dan tombol pintasan **GitHub Profil**.
3. Pada bagian **Hero**, pengunjung dapat melihat identitas pengembang (*Cecep Faisal Ahmad — Teknik Informatika, Institut Teknologi Garut*), tombol **Lihat Karya Proyek** untuk langsung menggulir ke daftar proyek, dan tombol **Hubungi Saya** untuk membuka aplikasi email menuju `2406033@itg.ac.id`.

![Halaman Beranda dan Profil](./screenshots/01-beranda-profil.png)

### 2. Melihat Teknologi yang Digunakan & Fokus Keahlian
1. Gulir (*scroll*) halaman ke bawah untuk melihat bagian **Teknologi yang Digunakan** yang menampilkan daftar *badge* teknologi (*Next.js 16*, *React*, *TypeScript*, *Tailwind CSS*, *Prisma ORM*, *MySQL*, *shadcn/ui*, *Motion*, *Git & GitHub*).
2. Di bawahnya terdapat bagian **Fokus Keahlian & Pengembangan Web** berupa 4 kartu interaktif dengan animasi *hover* yang menjelaskan bidang keahlian pengembang.

![Bagian Teknologi dan Fokus Keahlian](./screenshots/02-teknologi-dan-keahlian.png)

### 3. Menjelajahi Proyek Unggulan & Membuka Modal Detail Proyek
1. Lanjutkan menggulir ke bagian **Proyek Unggulan** (atau klik tombol **Lihat Karya Proyek** pada bagian Hero).
2. Pilih salah satu dari 3 kartu proyek yang tersedia, lalu klik tombol **Detail Proyek** di bagian bawah kartu.
3. Jendela modal (*Dialog*) akan muncul menampilkan deskripsi teknis proyek secara lengkap, daftar teknologi yang digunakan, serta tombol **Buka di GitHub** untuk mengunjungi repositori proyek. Untuk menutup modal, klik ikon tutup (`X`), tekan tombol `Esc`, atau klik area gelap di luar modal.

![Etalase Proyek Unggulan dan Modal Detail](./screenshots/03-proyek-unggulan-modal.png)

### 4. Melihat Footer & Mengakses dari Perangkat Mobile
1. Bagian paling bawah halaman menampilkan **Footer** berisi informasi hak cipta dan teknologi penyusun situs.
2. Pada perangkat seluler (*smartphone*), susunan grid kartu keahlian dan proyek otomatis tersusun dalam 1 kolom agar mudah dibaca tanpa harus menggulir ke samping.

![Footer dan Tampilan Mobile](./screenshots/04-footer-dan-mobile.png)
