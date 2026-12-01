# Menambah foto/video demonstrasi teknik

1. Taruh file di `public/teknik/<nama-teknik>/` (huruf kecil): `disintreuk`, `ditoel`, `dijambret`, `dikait`, `dijeungkalan`.
2. Daftarkan di `src/content/materi.js`, bagian `demo`. Contoh:

```js
Ditoel: [
  { jenis: 'video', src: '/teknik/ditoel/demo.mp4', poster: '/teknik/ditoel/demo.jpg', keterangan: 'Tampak depan' },
  { jenis: 'foto',  src: '/teknik/ditoel/posisi.jpg', keterangan: 'Posisi jari saat menyentuh senar' },
  { jenis: 'youtube', id: 'ID_VIDEO', keterangan: 'Demonstrasi lengkap' },
],
```

3. `git add .`, `git commit`, `git push`; Vercel membangun ulang otomatis.

## Format dan ukuran
- Video: MP4 (H.264 + AAC), 720p, usahakan di bawah 20 MB per file. GitHub menolak file di atas 100 MB.
- Foto: JPG atau WebP, lebar maksimal 1600 px, di bawah 500 KB.
- Video panjang atau banyak: unggah ke YouTube (Tidak Publik/Unlisted) dan pakai `jenis: 'youtube'`.
- Nama file: huruf kecil, tanpa spasi (`posisi-jari.jpg`). Linux (Vercel) membedakan huruf besar-kecil.
- Isi `keterangan` agar foto punya teks alternatif untuk pembaca layar.
