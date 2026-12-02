// Repertoar INTERNAL. Dua jenis:
//  - 'score': partitur skema 2.0 (src/core/score.js). Cacarakan 1-7 dibangun dari src/data/cacarakan.js (transkripsi belum divalidasi).
//  - 'demo' : latihan teknis dari src/config/songs.json (bukan partitur tradisional; tanpa penjarian).
import songs from '../config/songs.json';
import { parseSong } from '../core/songs.js';
import { compileScore } from '../core/score.js';
import { buildAll } from './cacarakan.js';

const built = buildAll(); // kosong bila CACARAKAN_CONFIG.layout = null (src/data/cacarakan.js)
export const SCORES = built.filter((b) => b.score).map((b) => b.score);
const bad = built.filter((b) => !b.hidden && !b.score).map((b) => ({ ok: false, playable: false, kind: 'score', id: b.piece.id, title: `${b.piece.judul} (data tidak valid)`, status: 'perlu-validasi', errors: b.errors, warnings: [], pending: [], meta: {}, events: [], rests: [], bars: [], totalBeats: 0 }));

const demos = songs.map((s, i) => {
  const id = `demo-${i + 1}`, p = parseSong(s.notes, s.bpm), beat = 60000 / s.bpm, events = [];
  p.events.forEach((e) => e.ids.forEach((sid) => events.push({ id: `${id}-e${String(events.length + 1).padStart(3, '0')}`, bar: null, beat: e.t / beat, durationBeats: e.d / beat,
    stringNumber: sid, fingering: null, technique: null, status: 'demo' })));
  return { ok: true, playable: true, kind: 'demo', id, title: s.title, catatan: s.catatan, status: 'demo', errors: [], warnings: [], pending: [],
    meta: { tempoBpm: s.bpm, timeSignature: null, source: 'src/config/songs.json' }, events, rests: [], bars: [], totalBeats: p.end / beat };
});
export const REPERTOIRES = [...SCORES.map(compileScore), ...bad, ...demos];
