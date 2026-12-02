// PENGATURAN FOTO SLIDE PENGENALAN. Hanya file ini yang perlu diubah untuk menambah atau mengganti foto.
// Letak foto : src/assets/pengenalan/  (JPG, JPEG, PNG). Di sini cukup menulis NAMA FILE-nya.
// Foto yang belum ada tidak menimbulkan error: slide memakai tampilan tanpa foto.
//
// layout  : 'cover' | 'split' | 'band' | 'glass' | 'collage'   (komposisi slide, lihat catatan di bawah)
// bg      : { file, pos }       foto latar. pos = titik fokus, format 'x% y%' (contoh '50% 30%' = agak ke atas)
// photos  : [{ file, caption, alt, pos }]  maksimal 3 foto berbingkai
//           caption = keterangan di foto (boleh kosong), alt = deskripsi untuk pembaca layar, pos = titik fokus
//
// Komposisi:
//   cover   : foto latar penuh + kolase 1-3 foto miring di kanan (slide judul)
//   split   : bingkai foto tegak di kiri, teks di kanan
//   band    : foto latar sebagai pita di atas judul + foto kecil bertumpuk (cocok untuk timeline)
//   glass   : foto latar penuh gelap, kartu kaca buram di atas (hanya memakai `bg`)
//   collage : mosaik foto di kiri, kartu di kanan

export const introMedia = {
  'slide-01': {
    layout: 'cover',
    bg: { file: 'sampul-latar.jpg', pos: '50% 40%' },
    photos: [
      { file: 'kacapi1.jpg', caption: 'Kacapi siter', alt: 'Kacapi siter Sunda', pos: '50% 50%' },
      { file: 'kacapi2.jpg', caption: '', alt: 'Pemain memetik kacapi', pos: '50% 50%' },
      { file: 'kacapi3.jpg', caption: '', alt: 'Detail dawai kacapi', pos: '50% 50%' },
    ],
  },
  'slide-02': {
    layout: 'split',
    photos: [
      { file: 'kacapi4.jpg', caption: 'Kacapi, alat musik petik Sunda', alt: 'Kacapi Sunda', pos: '50% 50%' },
    ],
  },
  'slide-03': {
    layout: 'band',
    bg: { file: 'sejarah-latar.jpg', pos: '50% 50%' },
    photos: [
      { file: 'kacapi3.jpg', caption: '', alt: 'Dokumentasi sejarah kacapi', pos: '50% 50%' },
      { file: 'kacapi5.jpg', caption: '', alt: 'Kacapi dalam pertunjukan', pos: '50% 50%' },
    ],
  },
  'slide-04': {
    layout: 'glass',
    bg: { file: 'kacapi1.jpg', pos: '50% 50%' },
  },
  'slide-05': {
    layout: 'collage',
    photos: [
      { file: 'kacapi6.jpg', caption: 'Bentuk badan kacapi', alt: 'Badan kacapi', pos: '50% 50%' },
      { file: 'kacapi7.jpg', caption: '', alt: 'Dawai kacapi', pos: '50% 50%' },
      { file: 'kacapi4.jpg', caption: '', alt: 'Jenis-jenis kacapi', pos: '50% 50%' },
    ],
  },
};
