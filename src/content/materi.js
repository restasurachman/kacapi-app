// Seluruh teks tab ada di sini. Ganti isi sesuai bahan ajar/dosen tanpa menyentuh komponen.
export const DRAF = '';

export const overview = {
  deskripsi: 'Virtual Kacapi 20 merupakan website pembelajaran sekaligus simulasi instrumen kacapi siter Sunda yang memiliki 20 senar. Melalui website ini, pengguna dapat mempelajari bagian-bagian kacapi, mengenal teknik penjarian, dan memahami pola iringan. Materi tersebut juga dilengkapi dengan simulasi kacapi 3D yang dapat dimainkan dan menghasilkan bunyi.',
  latar: 'Pembelajaran kacapi biasanya dilakukan dengan menggunakan instrumen secara langsung dan membutuhkan pendampingan. Melalui simulasi berbasis web, mahasiswa dapat mempelajari letak senar, susunan nada, serta teknik penjarian secara mandiri. Website ini dapat diakses melalui komputer maupun ponsel sehingga kegiatan belajar dan latihan menjadi lebih fleksibel.',
  tujuan: [
    'Memperkenalkan instrumen kacapi siter beserta bagian-bagian dan fungsi setiap komponennya.',
    'Memberikan pemahaman mengenai teknik penjarian dan pola iringan dalam permainan kacapi Kawih Wanda Anyar.',
    'Menyediakan media latihan interaktif dengan memanfaatkan suara hasil rekaman senar kacapi asli.'
  ],
  manfaat: [
    'Memberikan kesempatan untuk berlatih tanpa harus selalu menggunakan instrumen kacapi secara langsung.',
    'Membantu pengguna mengenali posisi nada dan susunan 20 senar melalui tampilan visual.',
    'Menjadi media pendukung dalam proses pembelajaran karawitan Sunda.'
  ],
  kacapi: 'Kacapi adalah alat musik petik tradisional khas masyarakat Sunda dari Jawa Barat. Yuk, kenali pengertian, sejarah, fungsi, dan karakteristiknya.',
  fitur: [
    ['m2', 'Anatomi 3D', 'Kenali bagian-bagian kacapi melalui model tiga dimensi dan pelajari fungsi setiap komponennya.'],
    ['m3', 'Teknik permainan', 'Pelajari tiga teknik penjarian dan tiga pola iringan dalam permainan kacapi Kawih Wanda Anyar.'],
    ['m5', 'Kacapi virtual', 'Mainkan senar menggunakan mouse, keyboard, atau layar sentuh. Tersedia juga tampilan roll nada dan contoh pola permainan.'],
  ],
};

export const materi1 = {
  // A. Pengertian Kacapi: kalimat pembuka + poin-poin penting.
  pengertian: 'Kacapi merupakan alat musik tradisional khas masyarakat Sunda yang berasal dari Jawa Barat.',
  pengertianPoin: [
    'Termasuk alat musik petik atau alat musik berdawai.',
    'Badan kacapi umumnya terbuat dari kayu, sedangkan dawainya terbuat dari logam.',
    'Dimainkan dengan cara dipetik atau dijentik menggunakan jari tangan.',
    'Menggunakan sistem nada pentatonik, yaitu lima nada pokok dalam satu oktaf.'
  ],
  // C. Fungsi Kacapi: lima fungsi utama (judul + penjelasan).
  fungsi: [
    { title: 'Pengiring vokal', text: 'Mengiringi penyanyi dalam membawakan lagu-lagu Sunda.' },
    { title: 'Pembawa melodi', text: 'Memainkan rangkaian nada utama dalam sebuah lagu.' },
    { title: 'Pengiring instrumen lain', text: 'Berkolaborasi dengan suling, rebab, tarawangsa, dan alat musik lainnya.' },
    { title: 'Sarana hiburan', text: 'Digunakan sebagai hiburan dalam kehidupan masyarakat.' },
    { title: 'Sarana upacara adat', text: 'Digunakan dalam beberapa kegiatan adat, khususnya upacara yang berkaitan dengan pertanian dan padi.' }
  ],
  // D. Karakteristik Kacapi.
  karakteristik: [
    'Memiliki bentuk badan yang menyerupai perahu atau kotak persegi, tergantung jenisnya.',
    'Terbuat dari bahan kayu dan memiliki dawai dari logam.',
    'Dimainkan dengan cara dipetik atau dijentik.',
    'Menggunakan laras atau sistem nada dalam karawitan Sunda.',
    'Menghasilkan suara yang khas, lembut, dan merdu.',
    'Memiliki beberapa jenis, seperti Kacapi Indung, Kacapi Rincik, Kacapi Siter, dan Kacapi Jentreng.'
  ],
};

// part: id dipakai AnatomyViewer. markerNote tampil bila bagian belum punya mesh di model.
export const anatomi = [
  {
    id: 'resonator',
    nama: 'Resonator',
    fungsi: 'Bagian badan kacapi yang berbentuk kotak kayu berongga. Komponen ini berfungsi memperkuat bunyi yang dihasilkan dari getaran senar sekaligus menjadi tempat pemasangan bagian-bagian instrumen lainnya.'
  },
  {
    id: 'bottomhole',
    nama: 'Bottom Hole (lubang resonator)',
    fungsi: 'Merupakan lubang yang terdapat pada bagian pelat bawah badan resonator dan ditunjukkan dalam diagram dimensi kacapi siter. Fungsi: [isi dari bahan ajar/dosen].',
    markerNote: 'Bentuk dan posisi diperkirakan dari diagram dimensi. File model tidak diubah; lihat dari bawah.'
  },
  {
    id: 'dawai',
    nama: 'Dawai (senar)',
    fungsi: 'Dawai atau senar merupakan bagian yang menghasilkan bunyi ketika dipetik. Kacapi siter memiliki 20 senar, dengan bagian senar yang bergetar berada di antara tumpang sari dan inang.'
  },
  {
    id: 'pureut',
    nama: 'Pureut',
    fungsi: 'Pureut merupakan pasak yang berada di ujung kacapi dan menjadi tempat mengaitkan senar. Bagian ini digunakan untuk mengatur kekencangan atau kelonggaran senar sehingga nada yang dihasilkan dapat disesuaikan.'
  },
  {
    id: 'tumpangsari',
    nama: 'Tumpang Sari',
    fungsi: 'Tumpang sari merupakan bagian yang berfungsi sebagai tumpuan senar. Letaknya berada di sisi kanan pemain dan menjadi salah satu batas dari bagian senar yang dapat bergetar.',
    markerNote: 'Penanda posisi (tidak ada mesh terpisah di model).'
  },
  {
    id: 'inang',
    nama: 'Inang',
    fungsi: 'Inang merupakan tumpuan kecil yang bentuknya menyerupai anak catur. Bagian ini terdapat pada setiap senar di sisi kiri pemain dan berfungsi sebagai batas getar senar pada sisi lainnya.'
  },
  {
    id: 'mataitik',
    nama: 'Mata Itik',
    fungsi: 'Mata itik merupakan bagian berbentuk bulatan pipih yang tersusun berderet pada papan bagian atas, dengan jumlah satu pada setiap senar. Fungsi: [isi dari bahan ajar/dosen].'
  },
  {
    id: 'pakukecil',
    nama: 'Paku Kecil',
    fungsi: 'Fungsi: [isi dari bahan ajar/dosen].',
    markerNote: 'Posisi penanda sementara. Model belum punya paku kecil.'
  },
];

// Sumber materi Teknik. Tampil di bawah halaman Teknik.
export const SUMBER_TEKNIK = 'Sumber: Bahan Ajar Instrumen Petik Repertoar II, Kacapi Kawih Wanda Anyar, Materi I (Konsep Dasar Permainan Kacapi Kawih Wanda Anyar), Sofyan Triyana, M.Sn. Gambar: dari bahan ajar yang sama.';

export const konsepKWA = {
  pengantar: 'Kacapi Kawih Wanda Anyar (KWA) merupakan bentuk pengembangan permainan kacapi yang digagas oleh Koko Koswara atau yang dikenal dengan sebutan Mang Koko pada tahun 1946 bersama kelompok Kanca Indihiang di Tasikmalaya. Seiring perkembangannya, repertoar KWA semakin beragam hingga mencapai masa kejayaan karya-karya Mang Koko pada tahun 1970-an. Karya-karya tersebut dikenal dengan istilah wanda anyar yang berarti gaya baru, dengan bentuk komposisi antara lain sekar gending kawih-kacapi dan kawih-gamelan.',
  pembeda: 'Permainan kacapi Kawih Wanda Anyar memiliki ciri tersendiri yang dapat dilihat dari penggunaan teknik penjarian, pola iringan, serta struktur garap sajiannya. Hal tersebut menjadi pembeda dengan permainan kacapi indung dalam Tembang Sunda Cianjuran maupun permainan kacapi Celempungan.',
  istilahTeknik: 'Teknik penjarian merupakan cara memainkan kacapi melalui pengaturan penggunaan jari dan posisi tangan saat memetik senar. Pelaksanaannya juga memperhatikan kekuatan petikan serta bagian jari yang bersentuhan dengan senar, baik menggunakan daging jari, kuku bagian depan, maupun kuku bagian belakang. Dalam permainan kacapi Kawih Wanda Anyar terdapat tiga teknik penjarian, yaitu toél, sintreuk, dan kait (koét).',
  istilahPola: 'Pola iringan merupakan susunan permainan yang menggabungkan teknik penjarian, pembagian wilayah nada atau senar, serta pengaturan waktu petikan ke dalam rangkaian tertentu. Setiap jari memiliki kode penggunaan untuk memainkan nada tujuan sesuai dengan susunan harmoni yang ingin dibentuk. Dalam materi ini terdapat tiga pola iringan, yaitu beulit kacang, ranggeum, dan jambrét.',
};

// Gambar ada di public/teknik/<id>/. Item demo: { jenis: 'foto'|'video'|'youtube', src|id, poster?, keterangan }.
// Foto/video tambahan cukup ditambahkan ke daftar demo (lihat docs/media-teknik.md).
export const teknikPenjarian = [
  {
    id: 'toel',
    nama: 'Toél',
    istilah:
      'Toél merupakan teknik memainkan kacapi dengan cara menyentuh dan memetik senar menggunakan ujung jari. Istilah ini berasal dari bahasa Sunda yang berarti colek, sesuai dengan gerakan jari ketika menyentuh senar untuk menghasilkan bunyi.',
    bagianJari:
      'Menggunakan bagian kulit pada ujung jari, terutama telunjuk tangan kiri.',
    langkah: [
      'Tempelkan ujung jari pada senar yang akan dimainkan.',
      'Tarik senar menggunakan ujung jari hingga menghasilkan tegangan.',
      'Lepaskan senar sehingga menghasilkan bunyi petikan. Setelah dilepaskan, arah gerakan jari menuju bagian dalam telapak tangan.',
    ],
    catatan:
      'Teknik toél umumnya digunakan untuk memainkan melodi atau mengisi rangkaian nada dalam permainan kacapi.',
    demo: [
      {
        jenis: 'foto',
        src: '/teknik/toel.png',
        keterangan:
          'Gambar 1. Visualisasi teknik toél. Penanda hijau menunjukkan titik sentuh jari pada senar.',
      },
    ],
  },

  {
    id: 'sintreuk',
    nama: 'Sintreuk',
    istilah:
      'Sintreuk merupakan teknik memainkan kacapi dengan cara menjentik atau menyentil senar menggunakan ujung kuku jari telunjuk. Istilah ini berasal dari bahasa Sunda yang berarti sentil, sesuai dengan gerakan jari saat membunyikan senar.',
    bagianJari:
      'Menggunakan bagian kuku pada jari telunjuk, khususnya sisi luar kuku. Teknik ini biasanya dilakukan menggunakan tangan kanan.',
    langkah: [
      'Sentuhkan bagian kuku jari telunjuk pada senar yang akan dimainkan.',
      'Dorong senar menggunakan kuku hingga senar mengalami tegangan.',
      'Lepaskan senar dengan gerakan menjentik sehingga menghasilkan bunyi petikan. Setelah dilepaskan, arah gerakan jari menuju bagian luar telapak tangan.',
    ],
    catatan:
      'Teknik sintreuk menghasilkan karakter bunyi petikan yang jelas dan tegas. Gerakan menjentik perlu dilakukan dengan tepat agar bunyi yang dihasilkan terdengar bersih.',
    demo: [
      {
        jenis: 'foto',
        src: '/teknik/sintreuk.png',
        keterangan:
          'Gambar 2. Visualisasi teknik sintreuk. Penanda hijau menunjukkan titik sentuh jari pada senar.',
      },
    ],
  },

  {
    id: 'kait',
    nama: 'Kait (koét)',
    istilah:
      'Kait atau koét merupakan teknik memainkan kacapi dengan cara mengait senar menggunakan ujung jari. Istilah koét dalam bahasa Sunda menggambarkan gerakan mengait atau menarik sesuatu, sesuai dengan cara jari menarik senar sebelum dilepaskan.',
    bagianJari:
      'Menggunakan bagian kuku pada sisi dalam jari.',
    langkah: [
      'Sentuhkan bagian kuku jari pada senar yang akan dimainkan.',
      'Kait dan tarik senar menggunakan ujung jari hingga menghasilkan tegangan.',
      'Lepaskan senar sehingga menghasilkan bunyi petikan. Setelah dilepaskan, arah gerakan jari menuju bagian dalam telapak tangan.',
    ],
    catatan:
      'Teknik kait digunakan untuk menghasilkan petikan yang teratur dan jelas. Ketepatan posisi jari serta gerakan ketika mengait dan melepaskan senar perlu diperhatikan agar bunyi yang dihasilkan sesuai dengan kebutuhan permainan.',
    demo: [
      {
        jenis: 'foto',
        src: '/teknik/kait.png',
        keterangan:
          'Gambar 3. Visualisasi teknik kait (koét). Penanda hijau menunjukkan titik sentuh jari pada senar.',
      },
    ],
  },
];

export const polaIringan = [
  {
    id: 'beulit-kacang', nama: 'Beulit kacang',
    istilah: 'Nama beulit kacang diambil dari bentuk akar kacang yang memiliki serabut dan saling melilit. Istilah ini digunakan untuk menggambarkan pola permainan ketika gerakan jari tangan kanan dan kiri tampak saling bersilangan atau melilit satu sama lain.',
    tangan: 'Menggunakan dua tangan yang memainkan senar secara bergantian atau bersahutan.',
    cara: [
      'Tangan kiri memainkan tiga senar secara berurutan. Setiap jari memiliki jarak satu senar dengan jari berikutnya.',
      'Tangan kanan memainkan empat senar secara berurutan dengan jarak satu senar di antara setiap jari.',
      'Ruang satu senar di antara jari digunakan oleh tangan yang lain. Dengan demikian, petikan tangan kanan dan kiri saling mengisi secara bergantian sehingga membentuk permainan yang bersahutan.'
    ],
    teknikJari: 'Jari-jari tangan kiri menggunakan teknik toél, sedangkan jari-jari tangan kanan menggunakan teknik kait (koét).',
    catatan: 'Dalam satu rangkaian kenongan atau goongan, setiap jari pada umumnya hanya memetik satu senar. Pengecualian terdapat pada ibu jari tangan kanan yang dapat memetik dua senar berbeda.',
    demo: [{ jenis: 'foto', src: '/teknik/beulit-kacang.png', keterangan: 'Gambar 4. Visualisasi penjarian pola iringan beulit kacang.' }],
  },
  {
    id: 'ranggeum', nama: 'Ranggeum',
    istilah: 'Ranggeum merupakan istilah dalam bahasa Sunda yang berarti menggenggam. Nama ini menggambarkan bentuk gerakan jari ketika memainkan pola iringan yang seolah-olah sedang menggenggam sesuatu.',
    tangan: 'Menggunakan satu tangan, yang secara konvensional dimainkan oleh tangan kanan.',
    cara: [
      'Petikan dimainkan secara bergantian antara jari tengah dan ibu jari.',
      'Setiap kali ibu jari melakukan petikan, jari manis dan telunjuk turut dimainkan secara bergantian.',
      'Rangkaian pola dipertahankan dan hanya mengalami perubahan atau berhenti pada bagian pancer, kenongan, atau goongan. Setelah mencapai bagian tersebut, pola dilanjutkan kembali pada nada tujuan berikutnya.'
    ],
    teknikJari: null,
    catatan: 'Pola ranggeum merupakan pengembangan dari pola dijengkalan pada kacapi Tembang Sunda Cianjuran. Pengembangannya dilakukan melalui penggunaan jari dan nada yang lebih beragam sehingga menghasilkan susunan harmoni tiga nada atau lebih.',
    demo: [{ jenis: 'foto', src: '/teknik/ranggeum.png', keterangan: 'Gambar 5. Visualisasi penjarian pola iringan ranggeum.' }],
  },
  {
    id: 'jambret', nama: 'Jambrét',
    istilah: 'Istilah jambrét menggambarkan gerakan jari-jari tangan yang seolah-olah sedang menjambret atau mengambil sesuatu dengan cepat.',
    tangan: 'Menggunakan satu tangan, yang secara konvensional dimainkan oleh tangan kanan.',
    cara: [
      'Beberapa senar dipetik secara bersamaan menggunakan teknik kait. Dalam satu kali petikan, dua sampai empat nada dapat dibunyikan dengan ritme yang sama.'
    ],
    teknikJari: 'Menggunakan teknik kait.',
    catatan: 'Pola jambrét umumnya digunakan dalam repertoar yang mengangkat tema nasionalisme, di antaranya lagu Sabilulungan dan Karatagan Pahlawan.',
    demo: [{ jenis: 'foto', src: '/teknik/jambret.png', keterangan: 'Gambar 6. Visualisasi penjarian pola iringan jambrét.' }],
  },
];

export const kodePenjarian = {
  tangan: {
    A: 'Tangan kanan',
    B: 'Tangan kiri'
  },
  jari: {
    a: 'Ibu jari',
    b: 'Telunjuk',
    c: 'Jari tengah',
    d: 'Jari manis',
    e: 'Kelingking'
  },
  
  contoh: ['Aa', 'Ab', 'Ba', 'Bb'],
  // Gambar/dokumen untuk tab Pola penjarian. Taruh file di public/teknik/pola-penjarian/ lalu daftarkan di sini:
  //   { jenis: 'foto', src: '/teknik/pola-penjarian/kode-jari.png', keterangan: 'Kode tangan dan jari' }
  //   { jenis: 'dokumen', src: '/teknik/pola-penjarian/lembar-kode.pdf', keterangan: 'Lembar kode penjarian (PDF)' }
  demo: [{ jenis: 'foto', src: '/teknik/pola-jari.png', keterangan: 'Gambar 7. Visualisasi pembagian kode jari.' }],
};

// B. Sejarah Singkat: dibaca slide timeline ({ when, title, text }).
export const sejarah = [
  { when: 'Sejak lama', title: 'Dikenal masyarakat Sunda', text: 'Kacapi merupakan salah satu alat musik tradisional yang sudah lama dikenal dalam kehidupan masyarakat Sunda.' },
  { when: 'Asal-usul', title: 'Belum diketahui pasti', text: 'Asal-usul kemunculan kacapi belum diketahui secara pasti karena belum ditemukan bukti sejarah yang benar-benar jelas.' },
  { when: '1518 M', title: 'Naskah Sanghyang Siksakandang Karesian', text: 'Salah satu sumber sejarah yang berkaitan dengan seni pantun Sunda adalah naskah Sanghyang Siksakandang Karesian tahun 1518 M.' },
  { when: 'Perkembangan', title: 'Pantun dan Tembang Sunda Cianjuran', text: 'Kacapi digunakan untuk mengiringi seni pantun dan kemudian berkembang dalam kesenian Tembang Sunda Cianjuran.' },
  { when: 'Sekitar 1960-an', title: 'Kacapi Siter dipopulerkan', text: 'Kacapi Siter semakin dikenal luas setelah dipopulerkan oleh Koko Koswara atau Mang Koko melalui karya-karya Kawih Wanda Anyar.' }
];