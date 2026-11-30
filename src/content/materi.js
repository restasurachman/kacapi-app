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
    ['m3', 'Teknik permainan', 'Lima teknik dengan penjelasan posisi jari.'],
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

// Isi tiap kolom dari diktat/dosen. null = tampil sebagai "belum diisi".
export const teknik = ['Disintreuk', 'Ditoel', 'Dijambret', 'Dikait', 'Dijeungkalan'].map((nama) => ({
  nama, deskripsi: null, posisiJari: null, ilustrasi: null, media: null,
}));

export const kodePenjarian = {
  tangan: { A: 'Tangan kanan', B: 'Tangan kiri' },
  jari: { a: 'Ibu jari', b: 'Telunjuk', c: 'Jari tengah', d: 'Jari manis', e: 'Kelingking' },
  contoh: ['Aa', 'Ab', 'Ba', 'Bb'],
};

export const sejarah = 'Sejarah singkat kacapi Sunda: [isi dari bahan ajar/dosen dengan sumber]. Belum ada materi sejarah yang diberikan.';
