// Data slide halaman Pengenalan. Teks materi TIDAK ditulis ulang di sini: dibaca dari materi.js (satu sumber).
// Cara menambah slide: tambah satu objek di array `introSlides`, pilih `type`, isi field sesuai template.
//   type: title | text | timeline | grid | diagram | comparison | interactive
//   status: 'draf' (menunggu validasi dosen) | 'placeholder' (isi belum ada) | 'final' (tanpa penanda)
//   source: catatan sumber (opsional, tampil kecil di slide)
import cfg from '../config/strings.config.json';
import { materi1 as m, sejarah, overview } from './materi.js';

const p2 = (n) => String(n).padStart(2, '0');
const span = (g) => (g.length ? `${p2(g[0].id)}–${p2(g[g.length - 1].id)}` : '-');
const nada = (g) => (g.length ? `${g[0].solfege} sampai ${g[g.length - 1].solfege}` : '-');

// Dipanggil saat render (bukan saat impor) agar pembagian senar mengikuti konfigurasi aktif (strings.config.json + modes.js).
export function getIntroSlides() {
  const hi = cfg.strings.filter((s) => s.group !== 'bass'), lo = cfg.strings.filter((s) => s.group === 'bass');
  return [
  { id: 'slide-01', type: 'title', title: 'Mengenal Kacapi Sunda', subtitle: 'Pengenalan instrumen petik Sunda', content: [overview.kacapi], status: 'draf' },
  { id: 'slide-02', type: 'text', title: 'Pengertian Kacapi', content: [m.pengertian], status: 'draf' },
  { id: 'slide-03', type: 'timeline', title: 'Sejarah Singkat', items: [], note: sejarah, status: 'placeholder' },
  { id: 'slide-04', type: 'grid', title: 'Fungsi dalam Kesenian Sunda', items: [], note: m.fungsi, status: 'placeholder' },
  { id: 'slide-05', type: 'grid', title: 'Karakteristik Kacapi', items: m.karakteristik.map((text, i) => ({ badge: p2(i + 1), text })), status: 'draf' },
  { id: 'slide-06', type: 'diagram', variant: 'strings', title: 'Kacapi 20 Senar', subtitle: 'Senar 01 terpendek sampai senar 20 terpanjang',
    stats: [[cfg.strings.length, 'senar seluruhnya'], [hi.length, `nada tinggi (${span(hi)})`], [lo.length, `bass (${span(lo)})`]],
    caption: 'Ilustrasi urutan panjang senar, bukan ukuran sebenarnya.', status: 'draf' },
  { id: 'slide-07', type: 'comparison', title: 'Nada Tinggi dan Bass', subtitle: 'Dua kelompok senar pada kacapi 20 senar',
    columns: [
      { label: 'Nada tinggi', tone: 'hi', rows: [['Nomor senar', span(hi)], ['Jumlah', `${hi.length} senar`], ['Rentang nada', nada(hi)]] },
      { label: 'Bass', tone: 'lo', rows: [['Nomor senar', span(lo)], ['Jumlah', `${lo.length} senar`], ['Rentang nada', nada(lo)]] },
    ], caption: 'Data dari konfigurasi aplikasi dan rekaman sampel per senar. Penjelasan peran musikal menunggu bahan ajar.', status: 'draf' },
  { id: 'slide-08', type: 'diagram', variant: 'parts', title: 'Bagian-bagian Kacapi', subtitle: 'Pilih bagian untuk melihat fungsinya',
    caption: 'Skema perkiraan, bukan skala. Letak mata itik dan paku kecil belum divalidasi.', status: 'draf' },
  { id: 'slide-09', type: 'interactive', title: 'Eksplorasi Anatomi Kacapi', subtitle: 'Putar model 3D dan pilih bagiannya', cta: { to: 'anatomi', label: 'Buka halaman Anatomi' }, status: 'draf' },
  ];
}
