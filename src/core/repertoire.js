// RepertoireImporter (validasi) + RepertoireEventScheduler.
import { TECHNIQUES } from '../config/modes.js';

const FINGERS = ['a', 'b', 'c', 'd', 'e'];
export const SUPPORTED_SCHEMA = '1.0';

// Mengembalikan { ok, errors[], warnings[], data }. Tidak pernah memuat data sebagian: jika ada error, data = null.
export function validateRepertoire(json) {
  const errors = [], warnings = [], err = (p, m) => errors.push(`${p}: ${m}`);
  if (!json || typeof json !== 'object' || Array.isArray(json)) return { ok: false, errors: ['File harus berupa objek JSON.'], warnings, data: null };
  if (json.schemaVersion !== SUPPORTED_SCHEMA) err('schemaVersion', `harus "${SUPPORTED_SCHEMA}" (ditemukan: ${JSON.stringify(json.schemaVersion)})`);
  const r = json.repertoire;
  if (!r || typeof r !== 'object') err('repertoire', 'objek identitas repertoar wajib ada');
  else {
    if (typeof r.id !== 'string' || !r.id.trim()) err('repertoire.id', 'wajib berupa teks');
    if (typeof r.title !== 'string' || !r.title.trim()) err('repertoire.title', 'judul wajib diisi');
    if (r.tempo !== undefined && !(Number.isFinite(r.tempo) && r.tempo > 0)) err('repertoire.tempo', 'harus angka positif');
  }
  if (!Array.isArray(json.events) || json.events.length === 0) err('events', 'harus berupa daftar dan tidak kosong');
  const events = [], seen = new Set();
  (Array.isArray(json.events) ? json.events : []).forEach((e, i) => {
    const p = `events[${i}]`; let bad = false; const E = (f, m) => { err(`${p}.${f}`, m); bad = true; };
    if (!e || typeof e !== 'object') return err(p, 'harus berupa objek');
    if (typeof e.id !== 'string' || !e.id.trim()) E('id', 'wajib berupa teks'); else if (seen.has(e.id)) E('id', `"${e.id}" dipakai lebih dari sekali`); else seen.add(e.id);
    if (!Number.isFinite(e.timestamp) || e.timestamp < 0) E('timestamp', 'harus angka milidetik >= 0');
    if (!Number.isInteger(e.stringNumber) || e.stringNumber < 1 || e.stringNumber > 20) E('stringNumber', 'harus bilangan bulat 1-20');
    if (e.hand !== 'A' && e.hand !== 'B') E('hand', 'hanya "A" (kanan) atau "B" (kiri)');
    if (!FINGERS.includes(e.finger)) E('finger', 'hanya a, b, c, d, atau e');
    if (!TECHNIQUES.includes(e.technique)) E('technique', `tidak didukung; pilih salah satu: ${TECHNIQUES.join(', ')}`);
    if (!bad) events.push({ id: e.id, timestamp: e.timestamp, stringNumber: e.stringNumber, hand: e.hand, finger: e.finger, technique: e.technique });
  });
  if (errors.length) return { ok: false, errors, warnings, data: null };
  events.sort((a, b) => a.timestamp - b.timestamp); // urutan stabil; event bersamaan tetap diproses
  const key = {};
  events.forEach((e) => { const k = `${e.timestamp}|${e.hand}${e.finger}`; if (key[k]) warnings.push(`Jari ${e.hand}-${e.finger} memetik dua senar pada ${e.timestamp} ms (${key[k]} dan ${e.id}).`); key[k] = e.id; });
  const hands = { A: 0, B: 0 }; events.forEach((e) => hands[e.hand]++);
  return { ok: true, errors, warnings, data: { meta: { ...json.repertoire }, events, durationMs: events[events.length - 1].timestamp, hands } };
}

// Satu jam (performance.now) menggerakkan semua: cue (lead ms sebelum petikan) dan pluck dipicu dari daftar yang sama.
export class RepertoireScheduler {
  constructor(emit, { leadMs = 260 } = {}) { this.emit = emit; this.lead = leadMs; this.items = []; this.t = 0; this.state = 'stopped'; this.speed = 1; this.onEnd = null; }
  load(events) { // tiap event -> 2 pemicu
    this.items = events.flatMap((e) => [{ at: e.timestamp - this.lead, type: 'cue', e }, { at: e.timestamp, type: 'pluck', e }]).sort((a, b) => (a.at - b.at) || ((a.type === 'cue' ? 0 : 1) - (b.type === 'cue' ? 0 : 1)));
    this.end = events[events.length - 1].timestamp + 600; this.stop();
  }
  play() { if (this.state === 'playing') return; this.state = 'playing'; this.last = performance.now(); this._tick(); }
  pause() { if (this.state === 'playing') { this.state = 'paused'; cancelAnimationFrame(this.raf); } }
  stop() { cancelAnimationFrame(this.raf); this.state = 'stopped'; this.t = -this.lead; this.idx = 0; } // garis waktu mulai dari -lead agar cue petikan pertama tidak terpotong
  _tick = () => {
    if (this.state !== 'playing') return;
    const now = performance.now(); this.t += (now - this.last) * this.speed; this.last = now;
    while (this.idx < this.items.length && this.items[this.idx].at <= this.t) { const it = this.items[this.idx++]; this.emit(it.type, it.e); }
    if (this.t >= this.end) { this.stop(); this.onEnd?.(); return; }
    this.raf = requestAnimationFrame(this._tick);
  };
}
