# KING CARWASH

Landing page satu halaman berbahasa Indonesia di Next.js 16, React 19, TypeScript dan GSAP. Roboto Condensed, Barlow Condensed ExtraBold dan Inter dimuat secara lokal. Lisensi font ada di `src/app/fonts`.

## Menjalankan proyek

Jalankan `npm ci` dan `npm run dev`, lalu buka [localhost:3000](http://localhost:3000). Untuk versi produksi, jalankan `npm run build` kemudian `npm start`.

## Konten sebelum publikasi

Data bisnis dan urutan bagian ada di `src/landing/content/site.ts`. Perubahan konten memerlukan build ulang.

- Cocokkan kembali `business` dengan pemilik dan [Google Maps](https://maps.app.goo.gl/6xMfDVQDvLQfeYoj7). Pada 19 Desember 2026, profil publik menampilkan King Car Wash, alamat di Krajan, nomor telepon, jam Sabtu dan rating 4,9. Jadwal tujuh hari mengikuti brief. Tombol kontak menggunakan telepon.
- Ganti ilustrasi AI di `public/assets` dan logo konsep di `src/landing/components/navigation.tsx`, `src/app/icon.svg` dan `src/app/favicon.ico` dengan aset resmi. Sesuaikan teks alternatif dan catatan ilustrasi di `src/landing/components/` setelah dokumentasi berizin tersedia.
- Isi `services[].price` dengan nominal rupiah bulat dan `includes` dengan rincian layanan. Nilai kosong menampilkan ajakan menghubungi tempat cuci.
- Periksa `stages` bersama pemilik sebelum mengatur `processConfirmed` menjadi true. Sesuaikan FAQ jika ada informasi tambahan.
- Isi `comparison` dengan objek berisi `before`, `after` dan `vehicle`. Gunakan dua jalur foto lokal yang diawali `/assets/` untuk kendaraan, sudut dan pencahayaan yang sama. Nilai null menampilkan perbandingan ilustratif cuci mobil dan cuci motor dengan label masing-masing.
- Isi `reviews` dengan kutipan asli menggunakan nama pemberi ulasan di `name`, kutipan di `quote` dan tautan sumber di `source`. Navigasi ulasan muncul jika ada dua atau lebih kutipan.

## Pengujian

Jalankan `npm run lint` dan `npm run build`. Setelah server berjalan, jalankan `npm run test:browser` dari terminal lain. Port alternatif bisa diberikan melalui `npm run test:browser -- http://127.0.0.1:3498`. Tes memakai Playwright Core, Chrome lokal dan koneksi ke Google Maps untuk memeriksa peta. Atur `CHROME_BIN` jika lokasi Chrome berbeda dari `/usr/bin/google-chrome-stable`.
