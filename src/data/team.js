// Satu-satunya sumber data anggota (kartu dan modal). Semua isi masih PLACEHOLDER: ganti dengan data asli.
// Tambah anggota = tambah satu objek. foto: path gambar (mis. '/team/nama.jpg') atau null.
// sosial: [{ label, url }] ditampilkan di bawah profil. Hapus entri yang tidak dipakai; kosongkan dengan [].
const medsos = (i) => [
  { label: 'Instagram', url: `https://instagram.com/username-anggota-${i}` },
];
const ph = (i, peran, bidang) => ({
  id: `anggota-${i}`, nama: `Nama Anggota ${i}`, peran, bidang,
  deskripsi: 'Deskripsi singkat anggota tim.',
  profil: 'Profil singkat anggota akan ditampilkan di sini.',
  latarBelakang: 'Latar belakang anggota akan ditampilkan di sini.',
  kontribusi: ['Kontribusi 1', 'Kontribusi 2'],
  foto: null, sosial: medsos(i),
});
export const team = [
   {
  id: 'anggota-1',            // unik, tanpa spasi
  nama: 'Denti Sri Astuti',
  peran: 'NIM 241231006',    // tampil sebagai badge
  bidang: 'Desain Antarmuka', // keahlian, tampil di bawah nama
  deskripsi: 'Satu kalimat singkat untuk kartu.',
  profil: 'Bertanggung jawab dalam mengoordinasikan pengembangan Virtual Kacapi 20 serta memastikan proses pengembangan berjalan sesuai tujuan proyek.',
  latarBelakang: 'Latar belakang anggota.',
  kontribusi: ['Kontribusi pertama.', 'Kontribusi kedua.'],
  foto: '/team/denti.jpg',     // atau null bila belum ada
  sosial: [
    { label: 'Instagram', url: 'https://instagram.com/dnti-024' },
  ],
},

{
  id: 'anggota-2',            // unik, tanpa spasi
  nama: 'Resta Satria Muharuri Surachman',
  peran: 'NIM 241231020',    // tampil sebagai badge
  bidang: 'Desain Antarmuka', // keahlian, tampil di bawah nama
  deskripsi: 'Satu kalimat singkat untuk kartu.',
  profil: 'Perancang tampilan dan alur penggunaan aplikasi supaya nyaman dipakai pembelajar.',
  latarBelakang: 'Latar belakang anggota.',
  kontribusi: ['Perancangan tata letak dan identitas visual.', 'Pengujian kemudahan penggunaan.', 'Penyusunan aset gambar dan ikon.'],
  foto: '/team/resta.jpg',     // atau null bila belum ada
  sosial: [
    { label: 'Instagram', url: 'https://instagram.com/restasurachman_' },
  ],
},

{
  id: 'anggota-3',            // unik, tanpa spasi
  nama: 'Dewi Siti Nurjanah',
  peran: 'NIM 241232032',    // tampil sebagai badge
  bidang: 'Desain Antarmuka', // keahlian, tampil di bawah nama
  deskripsi: 'Satu kalimat singkat untuk kartu.',
  profil: 'Menyusun dan memeriksa materi pembelajaran kacapi, termasuk notasi cacarakan dan penjelasan teknik penjarian.',
  latarBelakang: 'Latar belakang anggota.',
  kontribusi: ['Kontribusi pertama.', 'Kontribusi kedua.'],
  foto: '/team/dewi.jpg',     // atau null bila belum ada
  sosial: [
    { label: 'Instagram', url: 'https://instagram.com/id3w_dewisn' },
  ],
},

{
  id: 'anggota-4',            // unik, tanpa spasi
  nama: 'Salman Ahmad Yusup',
  peran: 'NIM 241231024',    // tampil sebagai badge
  bidang: 'Desain Antarmuka', // keahlian, tampil di bawah nama
  deskripsi: 'Satu kalimat singkat untuk kartu.',
  profil: 'Paragraf profil singkat untuk modal.',
  latarBelakang: 'Latar belakang anggota.',
  kontribusi: ['Kontribusi pertama.', 'Kontribusi kedua.'],
  foto: '/team/salman.jpg',     // atau null bila belum ada
  sosial: [
    { label: 'Instagram', url: 'https://instagram.com/slmnmdysf_' },
  ],
},

{
  id: 'anggota-5',            // unik, tanpa spasi
  nama: 'Rafi Nugraha Pratama Putra',
  peran: 'NIM 241232054',    // tampil sebagai badge
  bidang: 'Desain Antarmuka', // keahlian, tampil di bawah nama
  deskripsi: 'Satu kalimat singkat untuk kartu.',
  profil: 'Paragraf profil singkat untuk modal.',
  latarBelakang: 'Latar belakang anggota.',
  kontribusi: ['Kontribusi pertama.', 'Kontribusi kedua.'],
  foto: '/team/nunu.jpg',     // atau null bila belum ada
  sosial: [
    { label: 'Instagram', url: 'https://instagram.com/rnpp02' },
  ],
}
];