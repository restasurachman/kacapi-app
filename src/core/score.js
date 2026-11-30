// RepertoireManager (skema 2.0): partitur ber-birama -> event berbasis KETUKAN. Tempo (bpm) baru dipakai saat simulasi berjalan.
//
// Masukan:
// { schemaVersion:'2.0', id, title, status:'perlu-validasi'|'terkonfirmasi',
//   metadata:{ tempoBpm:null, timeSignature:'4/4'|null, source:null },
//   repeats:[{ fromBar, toBar, times }],                  // opsional; belum ada di Cacarakan 1
//   measures:[{ bar:1, status?, beats:[ [item, ...], ... ] }] }   // beats[k] = ketuk ke-(k+1); isinya 1-4 item = 1, 1/2, 1/3, 1/4 ketuk
// Opsional: measures[].voices = [{ beats:[...] }, ...] (beberapa baris/tangan pada birama yang sama; semuanya mulai di awal birama). item.weight (bulat >=1) = bobot durasi dalam satu ketuk (jumlah bobot <= 4), mis. [2,1,1] = 1/2, 1/4, 1/4.
// item: { type:'note', notes:[{ number:1-5, region:'high|medium|low|lower'|null, fingering:'Ab'|null, technique:null }], status? }
//     | { type:'rest' }                                    // angka 0: tidak berbunyi, tetap memakai waktu
// notes dengan lebih dari satu elemen = petikan simultan (posisi waktu sama).
import { REGIONS, stringFor, parseFingering } from './notation.js';
import { TECHNIQUES } from '../config/modes.js';

export const SCHEMA = '2.0';
export function compileScore(json) {
  const errors = [], warnings = [], pending = [], err = (p, m) => errors.push(`${p}: ${m}`);
  const bad = (m) => ({ ok: false, playable: false, errors: [m], warnings, pending, events: [], rests: [], bars: [], totalBeats: 0, meta: {}, id: null, title: '(tidak valid)' });
  if (!json || typeof json !== 'object') return bad('data harus berupa objek');
  if (json.schemaVersion !== SCHEMA) err('schemaVersion', `harus "${SCHEMA}"`);
  if (typeof json.id !== 'string' || !json.id) err('id', 'wajib berupa teks'); if (typeof json.title !== 'string' || !json.title) err('title', 'wajib berupa teks');
  const md = json.metadata || {}, tempo = md.tempoBpm ?? null;
  if (tempo !== null && !(Number.isFinite(tempo) && tempo > 0)) err('metadata.tempoBpm', 'null (belum ditetapkan) atau angka positif');
  let perBar = null;
  if (md.timeSignature != null) { const m = /^(\d+)\/4$/.exec(md.timeSignature); if (m) perBar = +m[1]; else err('metadata.timeSignature', `hanya format "N/4" yang didukung (ditemukan: ${JSON.stringify(md.timeSignature)})`); }
  const ms = Array.isArray(json.measures) ? json.measures : []; if (!ms.length) err('measures', 'tidak boleh kosong');
  const seenBar = new Set(), seenId = new Set(), unit = []; // unit = birama terkompilasi (tanpa pengulangan)
  ms.forEach((m, mi) => {
    const P = `measures[${mi}]`; if (!Number.isInteger(m?.bar) || m.bar < 0) return err(`${P}.bar`, 'harus bilangan bulat >= 0 (0 = anakrusis)');
    if (seenBar.has(m.bar)) err(`${P}.bar`, `birama ${m.bar} dipakai lebih dari sekali`); seenBar.add(m.bar);
    const voices = Array.isArray(m.voices) ? m.voices : [{ beats: m.beats }];
    if (!voices.length) return err(`${P}.voices`, 'tidak boleh kosong');
    const items = []; let len = 0;
    voices.forEach((v, vi) => {
      const V = Array.isArray(m.voices) ? `${P}.voices[${vi}]` : P;
      if (!Array.isArray(v?.beats) || !v.beats.length) return err(`${V}.beats`, 'daftar ketuk tidak boleh kosong');
      len = Math.max(len, v.beats.length);
      if (perBar && v.beats.length !== perBar) (m.pickup ? warnings : errors).push(`${V}.beats: ${v.beats.length} ketuk, signature ${md.timeSignature} meminta ${perBar}`);
      v.beats.forEach((grp, g) => {
        if (!Array.isArray(grp) || grp.length < 1 || grp.length > 4) return err(`${V}.beats[${g}]`, 'satu ketuk berisi 1-4 item; pembagian lain belum dikonfirmasi');
        const ws = grp.map((it) => it?.weight ?? 1), tot = ws.reduce((a, c) => a + c, 0);
        if (!ws.every((w) => Number.isInteger(w) && w >= 1) || tot > 4) return err(`${V}.beats[${g}]`, 'weight harus bilangan bulat >= 1 dan jumlahnya <= 4 per ketuk');
        let acc = 0;
        grp.forEach((it, j) => {
          const Q = `${V}.beats[${g}][${j}]`, pos = g + acc / tot, dur = ws[j] / tot, st = it?.status || m.status || json.status || 'perlu-validasi'; acc += ws[j];
          if (it?.type === 'rest') return items.push({ rest: true, pos, dur });
          if (it?.type !== 'note' || !Array.isArray(it.notes) || !it.notes.length) return err(Q, 'type harus "note" (dengan notes) atau "rest"');
          it.notes.forEach((n, k) => {
            const R = `${Q}.notes[${k}]`;
            if (!Number.isInteger(n.number) || n.number < 1 || n.number > 5) return err(`${R}.number`, 'harus 1-5 (angka 0 ditulis sebagai type "rest")');
            if (n.region != null && !REGIONS.includes(n.region)) return err(`${R}.region`, `harus ${REGIONS.join(' | ')} atau null`);
            let f = null; if (n.fingering != null) { f = parseFingering(n.fingering); if (!f) return err(`${R}.fingering`, `kode "${n.fingering}" tidak dikenal (A/B + a-e, mis. Ab)`); }
            if (n.dotsAbove != null && !(Number.isInteger(n.dotsAbove) && n.dotsAbove >= 0)) return err(`${R}.dotsAbove`, 'harus bilangan bulat >= 0');
            if (n.technique != null && typeof n.technique !== 'string') return err(`${R}.technique`, 'harus teks atau null');
            if (n.technique && !TECHNIQUES.includes(n.technique)) warnings.push(`${R}.technique: "${n.technique}" belum ada di daftar teknik`);
            items.push({ pos, dur, number: n.number, region: n.region ?? null, dots: n.dotsAbove ?? null, f, technique: n.technique ?? null, status: st, string: stringFor(n.number, n.region) });
          });
        });
      });
    });
    unit.push({ bar: m.bar, len, items });
  });
  // urutan birama dengan tanda ulang (tidak ada otomatis: hanya bila partitur memuat repeats)
  let seq = unit.map((_, i) => ({ i, r: 1 }));
  (json.repeats || []).forEach((rp, k) => {
    const a = unit.findIndex((u) => u.bar === rp.fromBar), b = unit.findIndex((u) => u.bar === rp.toBar);
    if (a < 0 || b < a || !(rp.times >= 2)) return err(`repeats[${k}]`, 'fromBar/toBar harus ada dan berurutan, times >= 2');
    const block = seq.filter((x) => x.i >= a && x.i <= b && x.r === 1), res = [];
    seq.forEach((x) => { res.push(x); if (x.i === b && x.r === 1) for (let t = 2; t <= rp.times; t++) block.forEach((y) => res.push({ i: y.i, r: t })); });
    seq = res;
  });
  const events = [], rests = [], bars = []; let start = 0;
  seq.forEach(({ i, r }) => {
    const u = unit[i]; bars.push({ bar: u.bar, startBeat: start, lengthBeats: u.len, pass: r });
    u.items.forEach((it, n) => {
      const base = { bar: u.bar, beat: start + it.pos, beatInBar: it.pos, durationBeats: it.dur };
      if (it.rest) return rests.push(base);
      const id = `${json.id}-b${String(u.bar).padStart(2, '0')}${r > 1 ? `r${r}` : ''}-${String(n + 1).padStart(2, '0')}`;
      if (seenId.has(id)) err(id, 'id event ganda'); seenId.add(id);
      events.push({ id, ...base, number: it.number, region: it.region, dotsAbove: it.dots, stringNumber: it.string, fingering: it.f, technique: it.technique, status: it.status });
      if (it.string === null) pending.push(`${id}: wilayah nada belum ditentukan (nomor senar belum bisa dihitung)`);
    });
    start += u.len;
  });
  if (errors.length) return { ok: false, playable: false, errors, warnings, pending, events: [], rests: [], bars: [], totalBeats: 0, meta: {}, id: json.id, title: json.title || '(tidak valid)' };
  events.sort((a, b) => a.beat - b.beat);
  return { ok: true, playable: pending.length === 0 && events.length > 0, errors, warnings, pending, kind: 'score', id: json.id, title: json.title, catatan: json.catatan ?? null, status: json.status || 'perlu-validasi',
    meta: { tempoBpm: tempo, timeSignature: md.timeSignature ?? null, source: md.source ?? null }, events, rests, bars, totalBeats: start };
}
