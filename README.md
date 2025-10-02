# Formulir Pendaftaran + Kartu Identitas Digital

Proyek ini adalah halaman web formulir pendaftaran yang menampilkan data menjadi kartu identitas digital dengan desain modern, efek 3D tilt, dan animasi estetis pada background.

## Fitur Utama
- Formulir pendaftaran: Nama, NIM (wajib, angka), opsional: Jurusan, Angkatan, Foto (URL atau Upload file/galeri)
- Kartu identitas digital: menampilkan data dengan desain kartu, chip, logo, glare/shine dinamis, dan tali (lanyard)
- Efek 3D Tilt stabil dengan `vanilla-tilt`, plus drag ringan pada kartu
- Hero section estetik: background gambar dengan overlay gradien animasi, partikel geometrik, dan kunang-kunang terang
- Interaksi kursor: kunang-kunang terdekat bersinar dan bergerak mengikuti kursor
- Animasi scroll: AOS (reveal), GSAP + ScrollTrigger (parallax ringan & reveal)

## Teknologi
- HTML + CSS (Tailwind via CDN) + JavaScript (vanilla)
- AOS (scroll reveal)
- GSAP + ScrollTrigger (parallax/reveal)
- vanilla-tilt (efek 3D kartu)

Semua library dimuat via CDN di `index.html`.

## Menjalankan Proyek
1. Download/clone folder proyek
2. Buka file `index.html` langsung di browser
   - Rekomendasi: gunakan ekstensi Live Server (VS Code) untuk auto reload

Tidak ada build step; ini proyek statis siap jalan.

## Struktur Berkas
- `index.html`: markup halaman, form, kontainer kartu, hero
- `styles.css`: gaya global, hero + overlay, efek kunang-kunang, style kartu + lanyard, animasi
- `script.js`: logika form, validasi, render kartu, inisialisasi AOS/GSAP/vanilla-tilt, animasi kunang-kunang, interaksi mouse
- `asset/`: tempat aset lokal (opsional untuk logo/foto default)

## Cara Pakai
1. Isi form minimal: `Nama` dan `NIM` (angka)
2. Foto:
   - Isi `URL Foto` atau
   - Upload `Foto` dari file/galeri (jika keduanya diisi, foto upload yang dipakai)
3. Klik `Submit` → kartu identitas digital akan muncul di sisi kanan
4. Arahkan kursor ke kartu untuk melihat tilt & shine; klik-tahan untuk drag ringan

## Kustomisasi Cepat
- Background hero: ubah URL pada `.hero { background-image: url('...') }` di `styles.css`
- Jumlah kunang-kunang: ubah `COUNT` di `script.js` (bagian “Fireflies dynamic creation”)
- Sensitivitas interaksi kunang-kunang: ubah `NEAR` (jumlah yang bereaksi) dan multiplier `0.08` (kecepatan menuju kursor)
- Ukuran kartu: ubah dimensi `.id-card { width / height }` di `styles.css` (sudah ada breakpoint mobile)
- Logo pada kartu: ubah `src` logo pada template kartu di `script.js` (bagian `renderCard`)
- Efek tilt: sesuaikan opsi `VanillaTilt.init(card, { max, speed, glare, 'max-glare' })` di `script.js`

## Catatan Validasi
- `NIM` wajib angka (`pattern="\d+"` dan validasi JS `^\d+$`)
- Jika input tidak valid, field akan diberi `.input-error` dan muncul alert

## Catatan Performansi
- Jumlah animasi partikel mempengaruhi performa perangkat lemah. Kurangi `COUNT` atau kecilkan ukuran `.firefly` bila perlu
- Library via CDN; pastikan koneksi internet saat pertama kali memuat halaman

## Lisensi Gambar
- URL background saat ini mengarah ke sumber eksternal. Pastikan Anda memiliki hak pakai atau ganti dengan gambar yang berlisensi sesuai kebutuhan

## Roadmap Opsional
- Mode gelap (dark mode)
- Export kartu sebagai PNG (gunakan html2canvas)
- Migrasi ke React + Framer Motion untuk micro-interactions lanjutan
- Penyimpanan localStorage untuk histori pendaftaran 