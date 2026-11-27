# Rencana Nikah (PWA) versi 1.1.0

Aplikasi perencana pernikahan yang jalan offline. Semua data tersimpan di perangkat pengguna.

## Isi folder
- `index.html` : seluruh aplikasi (satu berkas)
- `manifest.webmanifest` : nama, warna, dan ikon aplikasi
- `sw.js` : service worker (membuat aplikasi bisa dibuka tanpa internet)
- `icons/` : ikon aplikasi (192, 512, maskable, iOS, favicon)
- `fonts/` : huruf Raleway dan Nunito Sans (disimpan lokal)
- `xlsx.full.min.js` : pustaka Excel untuk impor, ekspor, dan template tamu (dimuat hanya saat dipakai)
- `_headers` : pengaturan cache untuk Netlify dan Cloudflare Pages
- `LISENSI.txt`, `LISENSI-SheetJS.txt` : lisensi komponen pihak ketiga

## Cara memasang di internet (wajib HTTPS)
PWA hanya bisa dipasang bila berada di alamat HTTPS. Pilih salah satu hosting gratis:
1. **Netlify**: buka situs Netlify, pilih unggah situs dengan menyeret seluruh isi folder ini. Anda mendapat alamat HTTPS.
2. **Cloudflare Pages**: buat proyek baru dengan opsi unggah langsung, lalu pilih folder ini.
3. **GitHub Pages**: unggah semua berkas ke satu repositori, lalu aktifkan GitHub Pages di pengaturan repositori.
Letakkan semua berkas di akar situs (jangan memasukkan folder ini ke dalam folder lain), karena `start_url` memakai `./`.

## Uji setelah terpasang
1. Buka alamatnya di Chrome. Di DevTools, tab Application: pastikan Manifest terbaca dan Service Worker berstatus activated.
2. Pada tab yang sama, centang Offline lalu muat ulang: aplikasi harus tetap terbuka.
3. Di Android Chrome: menu titik tiga, lalu Pasang aplikasi. Di iPhone Safari: Bagikan, lalu Tambah ke Layar Utama.
4. Di aplikasi, menu Lainnya menampilkan "Siap dipakai tanpa internet" bila cache sudah aktif.

## Memperbarui aplikasi
1. Ganti `index.html` (atau berkas lain) dengan versi baru.
2. Naikkan nomor `VERSI` di `sw.js` (misalnya 1.0.1) dan `APPV` di `index.html`.
3. Unggah ulang. Pengguna melihat pemberitahuan "Versi baru siap". Data mereka tidak terhapus.

## Lisensi (pagar aktivasi)
Aplikasi meminta kode aktivasi di awal bila kunci publik sudah dipasang. Tanpa kunci publik (kondisi paket ini), aplikasi terbuka bebas untuk keperluan uji.
Cara memasangnya memakai alat terpisah `generator-lisensi.html` (ada di paket Alat Penjual, jangan diunggah ke hosting). Ringkasnya: buat kunci, pasang kunci ke `index.html`, unggah ulang, lalu bagikan kode satu per pembeli. Lihat `PANDUAN-PENJUAL.md`.

## Catatan penting
- Data memakai penyimpanan peramban (sekitar 5 MB). Foto profil dikecilkan otomatis. Ingatkan pengguna mengunduh cadangan (.json) secara rutin.
- iPhone: bila aplikasi tidak dipasang di Layar Utama, Safari dapat menghapus data situs yang lama tidak dibuka. Anjurkan pengguna iPhone memasangnya.
- Mengganti nama atau ikon: ubah `manifest.webmanifest`, berkas di `icons/`, dan judul di `index.html`.
