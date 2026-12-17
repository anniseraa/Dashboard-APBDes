# Dashboard Transparansi APBDes

## Deskripsi
Dashboard Transparansi APBDes merupakan aplikasi berbasis web yang dibuat untuk membantu masyarakat memantau penggunaan anggaran desa, khususnya pada proyek perbaikan jalan. Aplikasi ini menyediakan informasi anggaran, realisasi penggunaan dana, dokumentasi kondisi jalan, serta fitur pengiriman laporan dari masyarakat.

## Fitur Utama
1. **Informasi Anggaran**  
   Menampilkan rincian anggaran dan realisasi berdasarkan kategori pengeluaran.

2. **Grafik Realisasi Anggaran**  
   Menampilkan persentase penggunaan anggaran dalam bentuk grafik.

3. **Dokumentasi Kondisi Jalan**  
   Menampilkan foto dan informasi kondisi jalan yang dilaporkan masyarakat.

4. **Laporan Masyarakat**  
   Memungkinkan masyarakat mengirim laporan terkait kondisi jalan disertai foto.

5. **Penyimpanan Data Terintegrasi**  
   Data laporan disimpan di Google Sheets, sedangkan foto disimpan di Google Drive.

## Teknologi yang Digunakan
- HTML
- CSS
- JavaScript
- Google Apps Script
- Google Sheets
- Google Drive
- Netlify
- GitHub

## Struktur Project
```text
Dashboard APBDes/
├── index.html
├── style.css
├── script.js
├── config.example.js
├── .gitignore
├── apps-script/
│   ├── Code.gs
│   └── appsscript.json
└── database/
    └── Template-Data-APBDes.xlsx
```

## Cara Menjalankan Project
1. Clone repository:
   `git clone https://github.com/anniseraa/Dashboard-APBDes.git`
2. Buka folder project di Visual Studio Code.
3. Salin `config.example.js` menjadi `config.js`.
4. Masukkan URL Web App Google Apps Script ke dalam `config.js`.
5. Jalankan website menggunakan ekstensi Live Server atau web server lokal.

## Backend dan Database
Aplikasi menggunakan Google Apps Script sebagai backend untuk menghubungkan website dengan Google Sheets dan Google Drive.

- Sheet `Anggaran` digunakan untuk menyimpan data anggaran dan realisasi.
- Sheet `Laporan` digunakan untuk menyimpan laporan masyarakat.
- Google Drive digunakan untuk menyimpan foto dokumentasi.

## Hosting
Website dipublikasikan menggunakan Netlify.

## Catatan
Repository ini berisi kode sumber dan template database. Data laporan masyarakat dan foto asli tidak disertakan untuk menjaga privasi.
