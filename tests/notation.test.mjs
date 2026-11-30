// Jalankan: node --import ./tests/register.mjs tests/notation.test.mjs
import assert from 'node:assert/strict';
import { REGIONS, stringFor, regionOfString, numberOfString, parseFingering } from '../src/core/notation.js';
import { compileScore } from '../src/core/score.js';
let n = 0; const ok = (name, fn) => { fn(); n++; console.log('OK  ', name); };
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} != ${b}`);

ok('pemetaan 20 senar sesuai tabel (wilayah x angka)', () => {
  const want = { high: [1, 2, 3, 4, 5], medium: [6, 7, 8, 9, 10], low: [11, 12, 13, 14, 15], lower: [16, 17, 18, 19, 20] };
  for (const r of REGIONS) for (let k = 1; k <= 5; k++) { assert.equal(stringFor(k, r), want[r][k - 1]); assert.equal(regionOfString(want[r][k - 1]), r); assert.equal(numberOfString(want[r][k - 1]), k); }
  assert.equal(stringFor(3, null), null); assert.equal(stringFor(0, 'high'), null); assert.equal(stringFor(6, 'high'), null);
});
ok('kode penjarian', () => {
  assert.deepEqual(parseFingering('Ab'), { code: 'Ab', hand: 'A', finger: 'b' }); assert.equal(parseFingering('B.b').code, 'Bb');
  assert.equal(parseFingering('Ca'), null); assert.equal(parseFingering('Af'), null);
});

const note = (number, region, fingering = null) => ({ type: 'note', notes: [{ number, region, fingering }] });
// DATA UJI SINTETIS (bukan partitur Cacarakan 1)
const base = (measures, extra = {}) => ({ schemaVersion: '2.0', id: 'uji', title: 'Uji', status: 'perlu-validasi', metadata: { tempoBpm: null, timeSignature: '4/4' }, measures, ...extra });
const bar1 = { bar: 1, beats: [[note(1, 'high', 'Ab')], [note(2, 'medium', 'Bb'), note(3, 'low')], [note(1, 'lower'), note(2, 'lower'), note(3, 'lower')], [{ type: 'rest' }]] };

ok('ritme: 1, 1/2, 1/3 ketuk dan rest tetap menempati waktu', () => {
  const r = compileScore(base([bar1])); assert.ok(r.ok && r.playable, r.errors.join('; '));
  const b = r.events.map((e) => +e.beat.toFixed(4)); assert.deepEqual(b, [0, 1, 1.5, 2, 2.3333, 2.6667]);
  near(r.events[0].durationBeats, 1); near(r.events[1].durationBeats, 0.5); near(r.events[3].durationBeats, 1 / 3);
  assert.equal(r.rests.length, 1); assert.equal(r.rests[0].beat, 3); assert.equal(r.rests[0].durationBeats, 1); assert.equal(r.totalBeats, 4);
  assert.deepEqual(r.events.map((e) => e.stringNumber), [1, 7, 13, 16, 17, 18]);
  assert.equal(r.meta.tempoBpm, null); // tempo tidak diisi otomatis
});
ok('seperempat ketuk dan petikan simultan', () => {
  const g = [note(1, 'high'), note(2, 'high'), note(3, 'high'), note(4, 'high')], chord = { type: 'note', notes: [{ number: 1, region: 'high' }, { number: 1, region: 'low' }] };
  const r = compileScore(base([{ bar: 1, beats: [g, [chord], [{ type: 'rest' }], [{ type: 'rest' }]] }]));
  assert.ok(r.ok, r.errors.join('; ')); assert.deepEqual(r.events.slice(0, 4).map((e) => e.beat), [0, 0.25, 0.5, 0.75]);
  const ch = r.events.filter((e) => e.beat === 1); assert.equal(ch.length, 2); assert.deepEqual(ch.map((e) => e.stringNumber).sort((a, b) => a - b), [1, 11]);
});
ok('wilayah belum diketahui -> senar null, pending, tidak playable', () => {
  const r = compileScore(base([{ bar: 1, beats: [[note(1, null)], [{ type: 'rest' }], [{ type: 'rest' }], [{ type: 'rest' }]] }]));
  assert.ok(r.ok); assert.equal(r.events[0].stringNumber, null); assert.equal(r.pending.length, 1); assert.equal(r.playable, false);
});
ok('validasi menolak data bermasalah', () => {
  const rest4 = [[{ type: 'rest' }], [{ type: 'rest' }], [{ type: 'rest' }], [{ type: 'rest' }]];
  assert.equal(compileScore(base([{ bar: 1, beats: [[1, 2, 3, 4, 5].map(() => note(1, 'high')), ...rest4.slice(1)] }])).ok, false); // 5 bagian/ketuk
  assert.equal(compileScore(base([{ bar: 1, beats: rest4.slice(0, 3) }])).ok, false);                                                 // 3 ketuk di 4/4
  assert.equal(compileScore(base([{ bar: 1, beats: [[note(1, 'high', 'Zz')], ...rest4.slice(1)] }])).ok, false);                      // kode jari
  assert.equal(compileScore(base([{ bar: 1, beats: [[note(6, 'high')], ...rest4.slice(1)] }])).ok, false);                            // angka 6
  assert.equal(compileScore(base([{ bar: 1, beats: rest4 }, { bar: 1, beats: rest4 }])).ok, false);                                  // birama ganda
  assert.equal(compileScore({ schemaVersion: '1.0' }).ok, false);
});
ok('pengulangan hanya bila dinyatakan; id unik', () => {
  const m = [{ bar: 1, beats: [[note(1, 'high')], [{ type: 'rest' }], [{ type: 'rest' }], [{ type: 'rest' }]] }];
  assert.equal(compileScore(base(m)).bars.length, 1);
  const r = compileScore(base(m, { repeats: [{ fromBar: 1, toBar: 1, times: 2 }] }));
  assert.ok(r.ok); assert.equal(r.bars.length, 2); assert.equal(r.events[1].beat, 4); assert.equal(new Set(r.events.map((e) => e.id)).size, 2); assert.equal(r.totalBeats, 8);
});

// ---- player (jam audio tiruan) ----
const { clock, played } = await import('./fake-engine.mjs');
const timers = {}; globalThis.setInterval = (f) => { timers.i = f; return 1; }; globalThis.clearInterval = () => { timers.i = null; };
globalThis.requestAnimationFrame = (f) => { timers.r = f; return 1; }; globalThis.cancelAnimationFrame = () => { timers.r = null; };
const { RepertoirePlayer, LEAD_BEATS } = await import('../src/core/player.js');
const run = (sec) => { for (let k = 0; k < sec / 0.025; k++) { clock.t += 0.025; timers.i?.(); const r = timers.r; timers.r = null; r?.(); } };
const rep = compileScore(base([bar1, { bar: 2, beats: [[note(1, 'high')], [note(2, 'high')], [note(3, 'high')], [note(4, 'high')]] }]));
const vis = [];

ok('player: jarak waktu = selisih ketukan x 60/tempo, urutan benar, visual sinkron', () => {
  const p = new RepertoirePlayer((e) => vis.push(e.id)); p.load(rep, 120); played.length = 0; p.play(); run(12);
  assert.equal(p.state, 'ended'); assert.equal(played.length, rep.events.length); assert.equal(vis.length, rep.events.length);
  const t = played.map((x) => x.when); near(t[1] - t[0], 1 * 60 / 120); near(t[2] - t[1], 0.5 * 60 / 120); near(t[4] - t[3], (1 / 3) * 60 / 120);
  assert.deepEqual(vis, rep.events.map((e) => e.id));
});
ok('player: jeda menahan, lanjut tidak menggandakan, tempo diubah menjaga proporsi', () => {
  const p = new RepertoirePlayer(() => {}); p.load(rep, 60); played.length = 0; p.play(); run(3.2); p.pause();
  const n = played.length, b = p.beat; run(2); assert.equal(played.length, n); near(p.beat, b);
  p.play(); run(0.5); p.setTempo(120); run(12);
  assert.equal(p.state, 'ended'); assert.equal(played.length, rep.events.length, 'tiap event bunyi tepat sekali');
  assert.deepEqual(played.map((x) => x.id), rep.events.map((e) => e.stringNumber));
  for (let i = 1; i < played.length; i++) assert.ok(played[i].when >= played[i - 1].when);
});
ok('player: reset ke awal; seek tidak membunyikan event terlewati', () => {
  const p = new RepertoirePlayer(() => {}); p.load(rep, 120); p.play(); run(1); p.reset(); assert.equal(p.state, 'stopped'); assert.equal(p.beat, LEAD_BEATS);
  played.length = 0; p.seek(4); p.play(); run(0.2); assert.equal(played.length, 1); assert.equal(played[0].id, 1);
});
console.log(`\n${n} kelompok uji lulus`);
