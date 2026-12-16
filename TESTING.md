# Laporan Pengujian Black-Box Testing

**Nama Aplikasi:** Portfolio Website — Isal (`2406033-Faisal`)  
**Repositori GitHub:** https://github.com/2406033-Faisal/portfolio-website  
**Live Deployment:** https://cecepfaisal.vercel.app/   
**Mata Kuliah:** Praktikum Pemrograman Web (IFRWP5151)  
**Modul:** Modul 11 – Pengujian Black-Box Testing & Dokumentasi Sistem  

---

## Tabel Skenario & Hasil Pengujian

| Test ID | Fitur Diuji | Skenario & Data Uji | Hasil yang Diharapkan | Hasil Aktual | Status |
| :--- | :--- | :--- | :--- | :--- | :---: |
| **TC-01** | Halaman Utama & Render Antarmuka (`/`) *(Positive Test)* | Mengakses URL `http://localhost:3000/` (atau `https://portfolio-website-red-theta-25.vercel.app`) pada browser. | Halaman merespons HTTP `200`, menampilkan header `Faisal.dev`, hero `Cecep Faisal Ahmad`, 9 *badge* `Teknologi yang Digunakan`, 4 kartu `Fokus Keahlian & Pengembangan Web`, 3 kartu `Proyek Unggulan`, serta footer tanpa error. | Halaman termuat dengan status `200`, seluruh bagian profil, keahlian, proyek, dan komponen visual (`Spotlight`, `SparklesCore`) tampil lengkap. | **PASS** |
| **TC-02** | Navigasi Anchor & Tautan Eksternal Hero/Header *(Positive Test)* | Mengklik tombol `Lihat Karya Proyek` (`#proyek`), tombol `GitHub Profil` di header, dan tombol `Hubungi Saya` (`mailto:2406033@itg.ac.id`). | Halaman menggulir ke bagian `#proyek` tanpa tertutup header (`scroll-mt-24`), tautan `GitHub Profil` terbuka di tab baru (`target="_blank"`), dan tombol `Hubungi Saya` mengarah ke alamat email pengembang. | Gulir anchor `#proyek`, tautan eksternal GitHub, dan tautan `mailto:` berfungsi sesuai atribut masing-masing tombol. | **PASS** |
| **TC-03** | Modal `Detail Proyek` & Tautan Repositori *(Positive Test)* | Mengklik tombol `Detail Proyek` pada salah satu kartu proyek (misal: *Sistem Autentikasi & Proteksi Halaman*), lalu memeriksa isi modal dan tombol `Buka di GitHub`. | Modal `Dialog` terbuka menampilkan judul proyek, deskripsi detail, *badge* teknologi, dan tombol `Buka di GitHub` menuju URL repositori proyek yang sesuai. | Modal `Dialog` terbuka dengan rincian lengkap proyek dan tombol `Buka di GitHub` mengarah ke URL repositori yang benar. | **PASS** |
| **TC-04** | Penutupan Modal `Detail Proyek` Tanpa Aksi Eksternal *(Negative / Boundary Test)* | Saat modal `Detail Proyek` terbuka, menekan tombol tutup (`X`), menekan tombol keyboard `Esc`, atau mengklik area overlay di luar modal tanpa membuka GitHub. | Modal tertutup bersih (`selectedProject` kembali kosong), tidak membuka tab eksternal, dan halaman utama tetap dapat dioperasikan tanpa error. | Modal tertutup rapi di semua cara penutupan dan interaksi halaman utama tetap berjalan normal. | **PASS** |
| **TC-05** | Akses Rute URL Tidak Terdaftar *(Negative Test)* | Mengakses alamat URL yang tidak tersedia pada aplikasi (contoh: `http://localhost:3000/halaman-tidak-ada`). | Aplikasi tidak mengalami *crash* dan mengembalikan respons HTTP `404` dengan halaman informasi **404 Not Found** standar Next.js. | Rute mengembalikan status `404` dan menampilkan halaman `404` secara terkendali tanpa error server. | **PASS** |
| **TC-06** | Akses Anchor Fragment Tidak Terdaftar *(Negative / Edge Case Test)* | Mengakses URL dengan fragment anchor yang tidak ada di halaman (contoh: `http://localhost:3000/#bagian-tidak-ada`). | Halaman utama tetap dirender utuh tanpa error JavaScript atau kerusakan tata letak. | Halaman utama tampil normal tanpa error runtime meskipun ID target fragment tidak tersedia. | **PASS** |
| **TC-07** | Responsivitas Layar (Desktop & Mobile) serta Interaksi Kursor *(Positive Test)* | Membuka aplikasi pada ukuran viewport desktop (`1366x768`) dan mobile (`375x812`), serta menggerakkan kursor di area halaman. | Grid keahlian dan proyek menyesuaikan kolom secara responsif (`grid-cols-1` di mobile, `md:grid-cols-2`/`md:grid-cols-3` di desktop) tanpa *horizontal overflow*, dan kanvas partikel (`pointer-events-none`) tidak menghalangi klik. | Tata letak menyesuaikan ukuran layar desktop maupun mobile tanpa elemen terpotong dan seluruh tombol tetap responsif saat diklik. | **PASS** |

---

## Ringkasan Hasil Pengujian

* **Total Skenario Uji:** 7 Test Case (4 Skenario Positif & 3 Skenario Negatif / Batas)
* **Jumlah Lulus (PASS):** 7 (100%)
* **Jumlah Gagal (FAIL):** 0 (0%)
* **Kesimpulan:** Seluruh fitur utama pada aplikasi `portofolio-website` (render halaman utama, navigasi anchor, modal detail proyek, penanganan rute tidak valid `404`, serta tata letak responsif) berjalan sesuai rancangan tanpa error.
