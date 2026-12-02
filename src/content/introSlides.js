// Data slide halaman Pengenalan. Teks materi TIDAK ditulis ulang di sini: dibaca dari materi.js (satu sumber).
// Cara menambah slide: tambah satu objek di array `introSlides`, pilih `type`, isi field sesuai template.
//   type: title | text | timeline | grid | diagram | comparison | interactive
//   status: 'draf' (menunggu validasi dosen) | 'placeholder' (isi belum ada) | 'final' (tanpa penanda)
//   source: catatan sumber (opsional, tampil kecil di slide)
// Halaman Pengenalan hanya memuat: pengertian, sejarah, fungsi, dan karakteristik.
// Bagian-bagian instrumen (anatomi) dan susunan nada ada di halaman Bagian Kacapi, bukan di sini.
import { materi1 as m, sejarah, overview } from './materi.js';
import { introMedia } from './introMedia.js';

const p2 = (n) => String(n).padStart(2, '0');

// Dipanggil saat render (bukan saat impor), dibaca langsung dari materi.js.
export function getIntroSlides() {
  const slides = [
    { id: 'slide-01', type: 'title', title: 'Mengenal Kacapi Sunda', subtitle: 'Pengenalan instrumen petik Sunda', content: [overview.kacapi], status: 'draf' },
    { id: 'slide-02', type: 'text', title: 'Pengertian Kacapi', content: [m.pengertian], points: m.pengertianPoin, status: 'draf' },
    { id: 'slide-03', type: 'timeline', title: 'Sejarah Singkat', items: sejarah, status: 'draf' },
    {
      id: 'slide-04', type: 'grid', variant: 'fungsi', title: 'Fungsi dalam Kesenian Sunda',
      items: m.fungsi.map(({ title, text }, i) => ({ badge: p2(i + 1), title, text })), status: 'draf'
    },
    { id: 'slide-05', type: 'grid', variant: 'karakter', title: 'Karakteristik Kacapi', items: m.karakteristik.map((text, i) => ({ badge: p2(i + 1), text })), status: 'draf' },
  ];
  // Foto dan komposisi tiap slide diatur terpisah di introMedia.js.
  return slides.map((sl) => ({ ...sl, ...introMedia[sl.id] }));
}