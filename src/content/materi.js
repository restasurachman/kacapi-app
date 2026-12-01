// Seluruh teks tab ada di sini. Ganti isi sesuai bahan ajar/dosen tanpa menyentuh komponen.
export const DRAF = 'Draf materi, menunggu validasi dosen.';

export const overview = {
  deskripsi: 'Virtual Kacapi 20 adalah website pembelajaran dan simulasi kacapi siter Sunda 20 senar. Pengguna belajar bagian instrumen, teknik, dan pola penjarian, lalu mencobanya langsung pada kacapi 3D yang bersuara.',
  latar: 'Belajar kacapi umumnya membutuhkan instrumen asli dan pendamping. Simulasi berbasis web memungkinkan mahasiswa berlatih mengenali senar, nada, dan penjarian di perangkat sendiri, di komputer maupun ponsel.',
  tujuan: ['Mengenalkan kacapi siter, bagian-bagiannya, dan fungsinya.', 'Menjelaskan teknik permainan dan kode penjarian dua tangan.', 'Menyediakan tempat berlatih dengan suara dari rekaman senar kacapi asli.'],
  manfaat: ['Berlatih tanpa instrumen fisik.', 'Memahami letak nada dan susunan 20 senar secara visual.', 'Menjadi pendamping bahan ajar karawitan Sunda.'],
  kacapi: 'Kacapi siter adalah alat musik petik Sunda berbentuk kotak resonator dengan deretan senar yang dipetik dengan jari. Pada simulasi ini ada 20 senar, dari nada Da1 sampai La4.',
  fitur: [
    ['m2', 'Anatomi 3D', 'Pilih bagian kacapi dan baca fungsinya.'],
    ['m3', 'Teknik permainan', 'Tiga teknik penjarian dan tiga pola iringan kacapi Kawih Wanda Anyar.'],
    ['m4', 'Pola penjarian', 'Kode tangan dan jari, lengkap dengan penerjemah kode.'],
    ['m5', 'Kacapi virtual', 'Main lewat mouse, keyboard, atau sentuhan; ada roll nada dan contoh pola.'],
  ],
};

export const materi1 = {
  pengertian: 'Kacapi siter adalah instrumen petik Sunda yang bunyinya berasal dari senar yang bergetar di atas kotak resonator.',
  karakteristik: ['Senar dipetik dengan jari kedua tangan.', 'Tiap senar bernada tetap, ditentukan oleh panjang bentang dan penyetelan.', 'Bentang senar dibatasi tumpang sari di satu sisi dan inang di sisi lain.', 'Bunyi diperkuat oleh kotak resonator.'],
  jumlahSenar: { total: 20, tinggi: '01 sampai 12 (terpendek ke panjang)', bass: '13 sampai 20' },
  fungsi: 'Fungsi kacapi dalam pembelajaran karawitan Sunda: [isi dari bahan ajar/dosen].',
};

// part: id dipakai AnatomyViewer. markerNote tampil bila bagian belum punya mesh di model.
export const anatomi = [
  { id: 'resonator', nama: 'Resonator', fungsi: 'Kotak kayu berongga yang memperkuat getaran senar menjadi bunyi, sekaligus badan tempat komponen lain dipasang.' },
  { id: 'bottomhole', nama: 'Bottom Hole (lubang resonator)', fungsi: 'Lubang pada pelat bawah badan resonator (tampak pada diagram dimensi kacapi siter). Fungsi: [isi dari bahan ajar/dosen].', markerNote: 'Bentuk dan posisi diperkirakan dari diagram dimensi. File model tidak diubah; lihat dari bawah.' },
  { id: 'dawai', nama: 'Dawai (senar)', fungsi: 'Sumber bunyi. Ada 20 senar; hanya bagian di antara tumpang sari dan inang yang bergetar.' },
  { id: 'pureut', nama: 'Pureut', fungsi: 'Pasak penyetel di ujung kacapi tempat senar dikaitkan dan dikencangkan atau dikendurkan untuk mengatur nada.' },
  { id: 'tumpangsari', nama: 'Tumpang Sari', fungsi: 'Tumpuan panjang di sisi kanan pemain yang menjadi batas getar senar.', markerNote: 'Penanda posisi (tidak ada mesh terpisah di model).' },
  { id: 'inang', nama: 'Inang', fungsi: 'Tumpuan kecil berbentuk anak catur, satu per senar, di sisi kiri pemain. Menjadi batas getar sisi lain.' },
  { id: 'mataitik', nama: 'Mata Itik', fungsi: 'Bulatan pipih berderet pada papan atas, satu per senar. Fungsi: [isi dari bahan ajar/dosen].' },
  { id: 'pakukecil', nama: 'Paku Kecil', fungsi: 'Fungsi: [isi dari bahan ajar/dosen].', markerNote: 'Posisi penanda sementara. Model belum punya paku kecil.' },
];

// Sumber materi Teknik. Tampil di bawah halaman Teknik.
export const SUMBER_TEKNIK = 'Sumber: Bahan Ajar Instrumen Petik Repertoar II, Kacapi Kawih Wanda Anyar, Materi I (Konsep Dasar Permainan Kacapi Kawih Wanda Anyar), Sofyan Triyana, M.Sn. Gambar: dari bahan ajar yang sama.';

export const konsepKWA = {
  pengantar: 'Kacapi Kawih Wanda Anyar (KWA) digagas oleh Koko Koswara (Mang Koko) pada tahun 1946 bersama kelompok Kanca Indihiang di Tasikmalaya. Repertoarnya terus bertambah dan bervariasi hingga tahun 1970-an menjadi masa jaya karya-karya Mang Koko yang dikenal sebagai wanda anyar (gaya baru), mencakup komposisi sekar gending kawih-kacapi maupun kawih-gamelan.',
  pembeda: 'Teknik penjarian, pola iringan, dan struktur garap sajian kacapi KWA berbeda cukup jelas dari kacapi indung dalam Tembang Sunda Cianjuran dan kacapi Celempungan.',
  istilahTeknik: 'Teknik penjarian adalah cara membunyikan kacapi dengan komposisi jari, posisi tangan, kekuatan petikan, serta bagian jari yang digunakan (daging, kuku depan, kuku belakang). Ada tiga teknik: toél, sintreuk, dan kait (koét).',
  istilahPola: 'Pola iringan adalah rangkaian teknik penjarian dengan pembagian wilayah nada (pada senar) dan waktu yang berbeda, digabung menjadi pola yang tetap. Tiap jari punya kode tertentu saat memetik ke nada tujuan, berkaitan dengan harmoni yang ingin dibentuk. Ada tiga pola: beulit kacang, ranggeum, dan jambrét.',
};

// Gambar ada di public/teknik/<id>/. Item demo: { jenis: 'foto'|'video'|'youtube', src|id, poster?, keterangan }.
// Foto/video tambahan cukup ditambahkan ke daftar demo (lihat docs/media-teknik.md).
export const teknikPenjarian = [
  {
    id: 'toel', nama: 'Toél',
    istilah: 'Diambil dari salah satu perlakuan jari dalam bahasa Sunda yang berarti "colek".',
    bagianJari: 'Ujung jari bagian dalam (kulit).',
    langkah: ['Sentuh senar.', 'Tarik senar.', 'Lepaskan senar; jari mengarah ke area dalam telapak tangan.'],
    catatan: 'Pada dasarnya toél dan kait adalah teknik yang sama. Bedanya terletak pada bagian jari yang bersentuhan dengan senar (kulit atau kuku).',
    demo: [{ jenis: 'foto', src: '/teknik/toel.png', keterangan: 'Gambar 1. Visualisasi teknik toél. Penanda hijau menunjukkan titik sentuh jari pada senar.' }],
  },
  {
    id: 'sintreuk', nama: 'Sintreuk',
    istilah: 'Diambil dari salah satu perlakuan jari dalam bahasa Sunda yang berarti "sentil".',
    bagianJari: 'Kuku jari bagian luar.',
    langkah: ['Sentuh senar.', 'Dorong senar.', 'Lepaskan senar; jari mengarah ke area luar telapak tangan.'],
    catatan: null,
    demo: [{ jenis: 'foto', src: '/teknik/sintreuk.png', keterangan: 'Gambar 2. Visualisasi teknik sintreuk. Penanda hijau menunjukkan titik sentuh jari pada senar.' }],
  },
  {
    id: 'kait', nama: 'Kait (koét)',
    istilah: 'Istilah "kait" atau "koét" berarti "kait".',
    bagianJari: 'Kuku jari bagian dalam.',
    langkah: ['Sentuh senar.', 'Tarik senar.', 'Lepaskan senar; jari mengarah ke area dalam telapak tangan.'],
    catatan: 'Pada dasarnya kait dan toél adalah teknik yang sama. Bedanya terletak pada bagian jari yang bersentuhan dengan senar (kuku atau kulit).',
    demo: [{ jenis: 'foto', src: '/teknik/kait.png', keterangan: 'Gambar 3. Visualisasi teknik kait (koét). Penanda hijau menunjukkan titik sentuh jari pada senar.' }],
  },
];

export const polaIringan = [
  {
    id: 'beulit-kacang', nama: 'Beulit kacang',
    istilah: 'Mengacu pada bentuk akar kacang yang serabut dan saling melilit. Dipakai sebagai nama pola yang jari tangan kanan dan kirinya tampak saling melilit.',
    tangan: 'Dua tangan, bersahutan.',
    cara: [
      'Tangan kiri memetik berurutan 3 senar, dengan jarak 1 senar di antara tiap jari.',
      'Tangan kanan memetik berurutan 4 senar, dengan jarak 1 senar di antara tiap jari.',
      'Jarak 1 senar pada tiap tangan adalah ruang untuk jari tangan yang lain, sehingga nada ditabuh bersahutan antara tangan kanan dan kiri.',
    ],
    teknikJari: 'Seluruh jari tangan kiri memakai teknik toél. Seluruh jari tangan kanan memakai teknik kait (koét).',
    catatan: 'Dalam satu kenongan/goongan, tiap jari memetik hanya 1 senar. Pengecualian: ibu jari tangan kanan memetik 2 senar yang berbeda.',
    demo: [{ jenis: 'foto', src: '/teknik/beulit-kacang.png', keterangan: 'Gambar 4. Visualisasi penjarian pola iringan beulit kacang.' }],
  },
  {
    id: 'ranggeum', nama: 'Ranggeum',
    istilah: 'Dari bahasa Sunda yang berarti menggenggam. Saat dimainkan, pola ini terlihat dan terasa seperti menggenggam sesuatu.',
    tangan: 'Satu tangan (konvensional: tangan kanan).',
    cara: [
      'Senar dipetik bersahutan antara jari tengah dan ibu jari.',
      'Setiap petikan ibu jari selalu disertai jari manis dan jari telunjuk yang ditabuh bergiliran.',
      'Pola hanya berubah atau berhenti pada wilayah pancer/kenongan/goongan, lalu dilanjutkan dengan pola yang sama pada nada tujuan berikutnya.',
    ],
    teknikJari: null,
    catatan: 'Pola ini pengembangan dari pola dijengkalan pada kacapi TSC, dengan pengembangan penggunaan jari dan nada sehingga membentuk harmoni 3 nada. Pada kenongan 5 (la) laras degung, swarantara yang dipakai selain kempyung, aduraras, dan gembyang adalah adumanis alit, yaitu nada 3 (na) dan 5 (la). Pada laras lain swarantaranya lebih beragam, misalnya kempyung alit antara nada 4 (ti) dan 1 (da) pada kenongan 4 (ti).',
    demo: [{ jenis: 'foto', src: '/teknik/ranggeum.png', keterangan: 'Gambar 5. Visualisasi penjarian pola iringan ranggeum.' }],
  },
  {
    id: 'jambret', nama: 'Jambrét',
    istilah: 'Mengacu pada perlakuan jari-jari tangan yang seakan menjambret sesuatu.',
    tangan: 'Satu tangan (konvensional: tangan kanan).',
    cara: ['Senar dipetik dengan teknik kait secara bersama-sama, sehingga 2 sampai 4 nada dipetik dalam satu ritme yang sama.'],
    teknikJari: 'Teknik kait.',
    catatan: 'Biasa dipakai pada repertoar bertema nasionalisme, seperti Sabilulungan dan Karatagan Pahlawan.',
    demo: [{ jenis: 'foto', src: '/teknik/jambret.png', keterangan: 'Gambar 6. Visualisasi penjarian pola iringan jambrét.' }],
  },
];

export const kodePenjarian = {
  tangan: { A: 'Tangan kanan', B: 'Tangan kiri' },
  jari: { a: 'Ibu jari', b: 'Telunjuk', c: 'Jari tengah', d: 'Jari manis', e: 'Kelingking' },
  contoh: ['Aa', 'Ab', 'Ba', 'Bb'],
};

export const sejarah = 'Sejarah singkat kacapi Sunda: [isi dari bahan ajar/dosen dengan sumber]. Belum ada materi sejarah yang diberikan.';