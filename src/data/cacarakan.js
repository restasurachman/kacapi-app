// Cacarakan 1-7 (diktat hlm. 25-28) -> skor skema 2.0. Sumber: src/data/cacarakan.json (transkripsi, BELUM divalidasi pengguna).
// Senar dihitung dari token lewat parseToken (src/core/notation.js). Hubungan baris: B.b dan A.b SEJAJAR pada garis birama yang sama
// (dua suara pada satu garis waktu) = 'bersamaan'. Dasar: kedua baris berbagi garis birama di partitur dan pada Cacarakan 2 saling mengisi ketuk.
// Belum ditetapkan: tempo (null), teknik petikan (null).
import data from './cacarakan.json';
import { parseBarString } from '../core/notation.js';

export const CACARAKAN_CONFIG = { layout: 'bersamaan' }; // null = jangan tampilkan di Praktik
export { data as cacarakanData };
const ROWS = ['B.b', 'A.b'], FING = Object.fromEntries(ROWS.map((r) => [r, data.baris[r].kode]));

// tiap ketuk = daftar item (1-4); "0" menjadi rest yang tetap memakai waktu; bobot dari penulisan :w
const beats = (row, str) => parseBarString(str).map((grp) => grp.map((t) => ({ ...(t.rest ? { type: 'rest' } : { type: 'note', notes: [{ number: t.number, region: t.region, dotsAbove: t.dotsAbove, fingering: FING[row] }] }), ...(t.weight !== 1 ? { weight: t.weight } : {}) })));

export function buildPiece(piece, cfg = CACARAKAN_CONFIG) {
  const errors = [], measures = []; let bar = 1;
  const voices = (strs) => ROWS.map((r) => { try { return { beats: beats(r, strs[r]) }; } catch (e) { errors.push(`${piece.judul} ${r} "${strs[r]}": ${e.message}`); return { beats: [] }; } });
  if (!cfg.layout) return null;
  if (cfg.layout !== 'bersamaan') return { score: null, errors: [`layout "${cfg.layout}" belum didukung`] };
  if (piece.anakrusis) measures.push({ bar: 0, pickup: true, voices: voices(piece.anakrusis) });
  piece.sistem.forEach((sys) => { for (let b = 0; b < 2; b++) measures.push({ bar: bar++, voices: voices({ 'B.b': sys['B.b'][b], 'A.b': sys['A.b'][b] }) }); });
  if (errors.length) return { score: null, errors };
  return { errors: [], score: { schemaVersion: '2.0', id: piece.id, title: piece.judul, catatan: piece.catatan ?? null, status: 'perlu-validasi',
    metadata: { tempoBpm: null, timeSignature: '4/4', source: `${data.sumber}` }, measures } };
}
export const buildAll = (cfg = CACARAKAN_CONFIG) => data.daftar.map((p) => ({ piece: p, ...(buildPiece(p, cfg) || { score: null, errors: [], hidden: true }) }));
