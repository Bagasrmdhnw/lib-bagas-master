
# Library

Library adalah aplikasi manajemen perpustakaan yang dirancang untuk membantu perpustakaan dalam mengelola koleksi buku, anggota, dan transaksi peminjaman dengan mudah dan efisien. Aplikasi ini menyediakan antarmuka yang intuitif serta fitur-fitur lengkap untuk mendukung operasional perpustakaan sehari-hari.

## Fitur Utama

-   **Manajemen Buku**: Tambah, edit, dan hapus data buku dengan informasi detail seperti judul, penulis, penerbit, tahun terbit, dan kategori.
-   **Manajemen Anggota**: Kelola data anggota perpustakaan termasuk pendaftaran anggota baru, pembaruan informasi, dan penghapusan anggota.
-   **Transaksi Peminjaman dan Pengembalian**: Catat transaksi peminjaman dan pengembalian buku dengan mudah serta cek status ketersediaan buku secara real-time.
-   **Pencarian Buku**: Fitur pencarian yang canggih untuk membantu menemukan buku berdasarkan judul, penulis, atau kategori.
-   **Laporan dan Statistik**: Buat laporan berkala mengenai peminjaman, pengembalian, dan data anggota untuk analisis dan evaluasi.

## Teknologi yang Digunakan

-   **Backend**: python
-   **Frontend**: React.js
-   **Database**: Baserow.io
-   **Authentication**: Token Authorization
-   **Hosting**: -

## Cara Instalasi

1.  **Clone Repository**

    Salin kode
    
    `git clone https://github.com/BimaBizz/lib-bagas
    cd library` 
    
2.  **Instalasi Dependensi**
        
    Salin kode
    
    `npm install` 
    
4. **Konfigurasi Environment** Buat file `.env` dan tambahkan konfigurasi berikut:
    
    rename .env.example -> .env
    
    VITE_LIB_NAME=IndoLibrary
    VITE_LIB_EMAIL=your-name@your-domain
    
    VITE_API_URL=https://xxxxxxxxxx.com
   
    VITE_API_KEY_ADMIN=Token  xxxxx

    VITE_API_KEY_PUSTAKAWAN=Token  xxxxx

    VITE_API_KEY_ANGGOTA=Token  xxxxx
     
     VITE_TINY_API_KEY=xxxxxx
    
6.  **Menjalankan Aplikasi**
    
    bash
    
    Salin kode
    
    `npm run dev` 
    

## Kontribusi

Kami menyambut kontribusi dari siapa saja. Jika Anda ingin berkontribusi, silakan fork repository ini, buat branch baru untuk fitur atau perbaikan yang Anda tambahkan, dan buat pull request. Pastikan untuk mengikuti panduan kontribusi yang telah disediakan.

## Lisensi

Aplikasi ini dilisensikan di bawah [GPL-3.0 license](https://github.com/BimaBizz/lib-bagas?tab=GPL-3.0-1-ov-file#readme)

