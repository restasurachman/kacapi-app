// Pembaca foto lokal untuk slide. Foto disimpan di src/assets/pengenalan/ (JPG, JPEG, PNG).
// Vite membaca isi folder itu saat build, jadi foto ikut terkemas dan tidak butuh server tambahan.
const files = import.meta.glob('../../assets/pengenalan/*.{jpg,jpeg,png,JPG,JPEG,PNG}', { eager: true, query: '?url', import: 'default' });

const byName = {};
for (const [path, url] of Object.entries(files)) byName[path.split('/').pop().toLowerCase()] = url;

// Mode pengembangan (npm run dev): foto yang belum ada ditampilkan sebagai kotak penanda.
export const IS_DEV = Boolean(import.meta.env && import.meta.env.DEV);

// Nama file tidak membedakan huruf besar/kecil. Mengembalikan null bila file belum ada.
export const photoUrl = (name) => (name ? byName[String(name).trim().toLowerCase()] || null : null);
