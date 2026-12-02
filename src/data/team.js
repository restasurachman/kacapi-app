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
    id: 'anggota-1',
    nama: 'Denti Sri Astuti',
    peran: 'NIM 241231006',
    bidang: 'Koordinasi dan Pengelolaan',
    deskripsi: 'CEO leutik nu resep ngatur, padahal dirina sorangan sok teu kaatur.',
    profil: 'Berperan dalam mengoordinasikan seluruh anggota tim serta memastikan setiap bagian dalam program Virtual Kacapi 20 berjalan secara terarah. Memiliki tanggung jawab dalam menjaga komunikasi, kerja sama, dan kesesuaian kegiatan dengan tujuan yang telah ditetapkan.',
    latarBelakang: 'Memiliki peran dalam pengelolaan dan koordinasi kegiatan kelompok, khususnya dalam membangun kerja sama serta mengarahkan pelaksanaan program secara sistematis.',
    kontribusi: [
      'Mengoordinasikan kegiatan dan komunikasi antaranggota.',
      'Memantau pelaksanaan program agar sesuai dengan tujuan.',
      'Menjaga keselarasan dan kerja sama dalam tim.'
    ],
    foto: '/team/denti.jpg',
    sosial: [
      { label: 'Instagram', url: 'https://instagram.com/dnti-024' },
    ],
  },

  {
    id: 'anggota-2',
    nama: 'Resta Satria Muharuri Surachman',
    peran: 'NIM 241231020',
    bidang: 'Pengembangan dan Implementasi Website',
    deskripsi: 'Katingalina anteng, padahal pikiranana geus siga Manajer pasar kaget.',
    profil: 'Bertanggung jawab dalam merancang, mengembangkan, dan mengimplementasikan website Virtual Kacapi sebagai media pengenalan instrumen musik petik Sunda, khususnya Kacapi Kawih Wanda Anyar.',
    latarBelakang: 'Memiliki ketertarikan pada penyajian informasi dan komunikasi visual sebagai sarana untuk memperkenalkan serta meningkatkan pemahaman terhadap budaya musik tradisional Sunda.',
    kontribusi: [
      'Mengembangkan struktur dan tampilan website.',
      'mengimplementasikan fitur interaktif.',
      'serta memastikan setiap halaman dapat berfungsi dengan baik dan memberikan pengalaman pengguna yang optimal.'
    ],
    foto: '/team/resta.jpg',
    sosial: [
      { label: 'Instagram', url: 'https://instagram.com/restasurachman_' },
    ],
  },

  {
    id: 'anggota-3',
    nama: 'Dewi Siti Nurjanah',
    peran: 'NIM 241232032',
    bidang: 'Materi dan Pembelajaran',
    deskripsi: 'Spesialis Last Minute, tapi hasilna sok maksimal.',
    profil: 'Berperan dalam mengembangkan dan menyusun materi pembelajaran yang berkaitan dengan instrumen kacapi Sunda. Berfokus pada pengenalan karakteristik instrumen, sistem nada, notasi cacarakan, serta teknik penjarian sebagai bagian dari upaya mendukung proses pembelajaran musik tradisional.',
    latarBelakang: 'Memiliki perhatian terhadap dokumentasi pengetahuan musik tradisional Sunda, khususnya dalam penyusunan materi pembelajaran yang sistematis dan mudah dipelajari.',
    kontribusi: [
      'Menyusun materi pengenalan instrumen kacapi.',
      'Mendukung dokumentasi sistem nada dan notasi cacarakan.',
      'Menyajikan informasi teknik dasar permainan kacapi.'
    ],
    foto: '/team/dewi.jpg',
    sosial: [
      { label: 'Instagram', url: 'https://instagram.com/id3w_dewisn' },
    ],
  },

  {
    id: 'anggota-4',
    nama: 'Salman Ahmad Yusup',
    peran: 'NIM 241231024',
    bidang: 'Dokumentasi dan Informasi',
    deskripsi: 'Tukang Ice Breaking pas diskusi tegang, supaya teu pada stress..',
    profil: 'Berperan dalam mendukung pengelolaan informasi dan dokumentasi yang berkaitan dengan instrumen kacapi. Memiliki fungsi dalam membantu menjaga kelengkapan informasi, memperkuat sumber pengetahuan, serta mendukung penyampaian nilai-nilai budaya musik tradisional Sunda.',
    latarBelakang: 'Memiliki perhatian terhadap pengenalan dan pelestarian budaya lokal melalui pengumpulan, pengelolaan, serta penyampaian informasi yang relevan.',
    kontribusi: [
      'Mendukung pengumpulan informasi terkait instrumen kacapi.',
      'Membantu dokumentasi pengetahuan dan budaya musik Sunda.',
      'Menunjang kelengkapan informasi program edukasi.'
    ],
    foto: '/team/salman.jpg',
    sosial: [
      { label: 'Instagram', url: 'https://instagram.com/slmnmdysf_' },
    ],
  },

  {
    id: 'anggota-5',
    nama: 'Rafi Nugraha Pratama Putra',
    peran: 'NIM 241232054',
    bidang: 'Dokumentasi dan Informasi',
    deskripsi: 'Tukang Quality Control hasil pagawean batur bari nyemangatan nu geus mimiti tunduh.”.',
    profil: 'Berperan dalam mendukung pengembangan konten edukatif yang memperkenalkan instrumen kacapi, khususnya Kacapi Kawih Wanda Anyar. Berfokus pada penyampaian pengetahuan mengenai karakteristik, fungsi, dan nilai budaya instrumen sebagai bagian dari upaya memperluas wawasan masyarakat terhadap musik tradisional Sunda.',
    latarBelakang: 'Memiliki ketertarikan terhadap pengenalan budaya musik tradisional Sunda serta pengembangan media edukasi yang dapat membantu masyarakat mengenal warisan seni dan budaya daerah.',
    kontribusi: [
      'Mendukung pengembangan materi pengenalan kacapi.',
      'Membantu penyampaian informasi mengenai Kacapi Kawih Wanda Anyar.',
      'Mendorong pemanfaatan media edukasi untuk memperkenalkan budaya Sunda.'
    ],
    foto: '/team/nunu.jpg',
    sosial: [
      { label: 'Instagram', url: 'https://instagram.com/rnpp02' },
    ],
  },
];
