# 🌿 MEDI-ASSIST Pro: Sistem Pakar Klasifikasi Triase Medis

Selamat datang di repositori proyek **MEDI-ASSIST Pro**! Aplikasi ini dikembangkan sebagai solusi alternatif berbasis kecerdasan buatan (*Expert System*) untuk membantu tenaga medis umum maupun masyarakat awam dalam melakukan penilaian awal tingkat kegawatan kondisi kesehatan (*Triage*) secara cepat dan mandiri.
Proyek ini lahir dari sebuah keresahan nyata mengenai keterbatasan akses dokter spesialis di daerah pedesaan dan puskesmas terpencil. Dengan MEDI-ASSIST, proses pemilahan kondisi pasien tidak lagi harus memakan waktu lama, sehingga penanganan darurat bisa diprioritaskan secara objektif.
---
## Kenapa Memilih MEDI-ASSIST?

Berbeda dengan sistem diagnosa konvensional yang rumit, MEDI-ASSIST menawarkan beberapa keunggulan taktis:

* **Rumpun Gejala yang Luas & Relevan:** Menyediakan 9 kategori keluhan harian, mulai dari Demam, Batuk/Flu, Pencernaan, Diare, Sakit Kepala, Ruam Kulit, Sakit Gigi, Nyeri Sendi, hingga gejala Diabetes.
* **Mesin Inferensi yang Cepat:** Menggunakan pendekatan algoritma *Decision Tree* kuantitatif yang menghitung akumulasi bobot jawaban pasien untuk menentukan klaster hasil secara instan.
* **Desain Humanis & Nyaman di Mata:** Antarmuka dirancang dengan psikologi warna *Fresh Medical Green* untuk meminimalisir kepanikan pasien dan memberikan kenyamanan visual selama pengisian kuesioner.
* **Sangat Ringan & Portabel (*Zero Backend*):** Aplikasi ini murni berjalan di sisi klien (*client-side*). Tanpa database eksternal, tanpa instalasi *software* berat, dan bisa langsung dijalankan lewat perangkat komputer berspesifikasi rendah di pelosok desa sekalipun.

---
## 🛠️ Stack Teknologi yang Digunakan
Aplikasi ini dibangun dari dasar menggunakan teknologi web murni (*Vanilla Stack*) tanpa bantuan *framework* pihak ketiga, demi menjaga performa agar tetap ringan:

1.  **HTML5** – Digunakan untuk membangun fondasi, kerangka dokumen, dan komponen interaktif seperti kartu kuesioner dinamis.
2.  **CSS3** – Mengatur tata letak visual modern, responsivitas layar, hingga efek grafis *circular progress bar* untuk indikator persentase hasil.
3.  **Vanilla JavaScript (ES6)** – Sebagai otak utama (*the brain*) yang menampung objek basis pengetahuan (*Knowledge Base*) serta menggerakkan mesin penalaran sistem pakar.

---
## 📦 Struktur Berkas di Dalam Proyek
* `index.html` — Struktur utama antarmuka web GUI.
* `style.css` — Dokumentasi desain dan tata letak warna hijau medis.
* `script.js` — Logika sistem pakar dan objek basis data medis.

## 🚀 Cara Menjalankan Aplikasi
1. Unduh atau *Clone* repositori ini ke komputer Anda.
2. Buka folder proyek menggunakan **Visual Studio Code**.
3. Klik kanan pada berkas `index.html`, lalu pilih **Open with Live Server**.
4. Aplikasi siap digunakan langsung melalui peramban web (*browser*) Anda!