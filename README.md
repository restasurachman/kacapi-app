# Virtual Kacapi 20 (kerangka awal)
npm install && npm run dev   (buka alamat yang tampil; di ponsel pakai alamat jaringan lokal)
- Klik/ketuk senar atau tekan tombol sesuai `src/config/strings.config.json` (keyCode).
- Mouse: tahan klik kiri lalu geser melintasi senar (glissando). Putar kamera: klik kanan; dua jari di layar sentuh.
- Getaran senar hanya di antara tumpangsari (kanan pemain) dan inang (kiri); konstanta AMP, tau, frekuensi ada di src/scene/Kacapi.jsx.
- Belum ada: animasi jari, glissando sentuh, pengaturan tombol.
- Panel bawah: volume, bisukan, pilih dan putar lagu (tempo dapat diubah), roll nada 20 senar yang juga bisa dimainkan (klik, geser, multi-sentuh).
- Menambah lagu: edit src/config/songs.json. Notasi: Da2/1 Mi2/0.5 r/1 Da2+Da1/2 (nada+oktaf sesuai nama sampel, /ketukan, r=jeda, +=serempak).

## v0.4: halaman Tim dengan modal profil (data di src/data/team.js, komponen src/components/TeamModal.jsx)

## v0.3: tampilan ungu-emas, 9 halaman
Rute hash: #/ (Beranda), login, daftar, pengenalan, anatomi, teknik, praktik, tim, profil.
- Login/daftar = MOCK di localStorage (src/auth.jsx), bukan keamanan produksi. Halaman terlindungi diatur `PROTECTED` di src/App.jsx.
- Teks materi: src/content/materi.js ([isi dari ...] = menunggu bahan dosen). Tim: src/data/team.js.
- Praktik: kuis di src/pages/Practice.jsx memakai kacapi 3D + audio yang sudah ada; penilaian dari senar yang diklik/ditekan, bukan deteksi suara.
- Tema: variabel warna di src/styles/app.css. Font Poppins/Inter dimuat dari Google Fonts (butuh internet; ada fallback).

## v0.5: Praktik dengan POV kamera + KacapiRepertoireVisualizer
- Halaman Praktik: src/pages/Practice.jsx. Kamera: src/scene/CameraRig.jsx (preset di PRESET). Visualizer: src/components/KacapiRepertoireVisualizer.jsx. Jam tunggal: src/core/player.js.
- Repertoar internal: src/data/repertoires.js (notasi dari src/config/songs.json). Tidak ada upload, kuis, atau tangan 3D di halaman ini.
- Modul lama yang tidak dipakai lagi di halaman Praktik tetap ada: QuizPanel.jsx, Hands.jsx/handRig.js, validateRepertoire di core/repertoire.js.

## v0.6: sistem repertoar berbasis ketukan
- Format dan cara mengisi: docs/format-repertoar.md. Uji: `npm test`.
- Jam: src/core/player.js menjadwalkan audio di jam AudioContext (engine.js: playString(id, v, when), cancelPending). Playhead dan visual memakai jam yang sama.
- Cacarakan 1 BELUM diisi (menunggu partitur, transkripsi, dan validasi). Repertoar yang tampil sekarang hanya latihan contoh dari src/config/songs.json.
- Batas bass dipakai 13-20 (halaman Pengenalan sudah disesuaikan).

## v0.7: materi Cacarakan 1 (menunggu validasi)
- Data: src/data/cacarakan.json (transkripsi dari pengguna; token dicocokkan dengan pemetaan senar lewat parseToken). Tampil di halaman Teknik > "Notasi Cacarakan 1".
- Pembangun skor: src/data/cacarakan.js. CACARAKAN_CONFIG.layout ('bersamaan' | 'berurutan') sengaja kosong: Cacarakan 1 belum muncul di Praktik sampai dikonfirmasi.

## v0.9: Cacarakan 1-7 dapat dimainkan
- Sumber: src/data/cacarakan.json (format ringkas per ruas, lihat bagian "format" di dalamnya), dari diktat hlm. 25-28. Status: belum divalidasi.
- Builder: src/data/cacarakan.js. Layout 'bersamaan' (dua suara B.b dan A.b pada satu garis waktu). Tempo dan teknik masih kosong.
- Skema 2.0 bertambah: measures[].voices (beberapa suara per birama), item.weight (bobot pembagian ketuk), bar 0 = anakrusis.
