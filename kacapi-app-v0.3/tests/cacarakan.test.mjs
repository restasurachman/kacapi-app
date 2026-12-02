// Jalankan: node --import ./tests/register.mjs tests/cacarakan.test.mjs
import assert from 'node:assert/strict';
import { compileScore } from '../src/core/score.js';
import { parseToken, parseBarString } from '../src/core/notation.js';
import { buildAll, buildPiece, cacarakanData as cd } from '../src/data/cacarakan.js';
let n = 0; const ok = (name, fn) => { fn(); n++; console.log('OK  ', name); };
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} != ${b}`);

ok('parseToken: titik -> wilayah -> senar', () => {
  const t = parseToken; assert.equal(t('1').stringNumber, 6); assert.equal(t("1'").stringNumber, 11); assert.equal(t("1''").stringNumber, 16); assert.equal(t('1,').stringNumber, 1);
  assert.equal(t('5,').stringNumber, 5); assert.equal(t("5''").stringNumber, 20); assert.equal(t('0').rest, true); assert.equal(t("0'"), null); assert.equal(t('6'), null);
});
ok('parseBarString: ketuk, kelompok, bobot', () => {
  const g = parseBarString("0 [1' 2'] [4:2 3 2] 5,");
  assert.deepEqual(g.map((x) => x.length), [1, 2, 3, 1]); assert.deepEqual(g[2].map((x) => x.weight), [2, 1, 1]); assert.equal(g[3][0].stringNumber, 5);
  assert.throws(() => parseBarString('0 9'));
});
const all = buildAll(), by = Object.fromEntries(all.map((b) => [b.piece.id, compileScore(b.score)]));
ok('7 cacarakan, semuanya valid dan playable', () => {
  assert.equal(all.length, 7);
  for (const [id, r] of Object.entries(by)) { assert.ok(r.ok && r.playable, `${id}: ${r.errors.concat(r.pending).join('; ')}`); assert.equal(r.meta.tempoBpm, null); assert.equal(r.meta.timeSignature, '4/4'); assert.ok(r.events.every((e) => e.stringNumber >= 1 && e.stringNumber <= 20 && e.fingering)); }
});
ok('jumlah birama dan ketuk per cacarakan', () => {
  const want = { 1: [8, 32], 2: [8, 32], 3: [3, 9], 4: [4, 16], 5: [4, 16], 6: [8, 32], 7: [4, 16] };
  for (const [k, [bars, beats]] of Object.entries(want)) { const r = by[`cacarakan-${k}`]; assert.equal(r.bars.length, bars, `C${k} birama`); assert.equal(r.totalBeats, beats, `C${k} ketuk`); }
  assert.equal(by['cacarakan-3'].bars[0].bar, 0); assert.equal(by['cacarakan-3'].bars[0].lengthBeats, 1);
});
ok('jumlah petikan = jumlah token bukan-0 pada data (tiap ruas dihitung independen)', () => {
  for (const p of cd.daftar) {
    const rows = []; if (p.anakrusis) rows.push(p.anakrusis['B.b'], p.anakrusis['A.b']); p.sistem.forEach((s) => rows.push(...s['B.b'], ...s['A.b']));
    const count = rows.join(' ').replace(/[\[\]]/g, '').split(/\s+/).filter((t) => t && !t.startsWith('0')).length;
    assert.equal(by[p.id].events.length, count, p.id);
  }
});
ok('Cacarakan 1: ketuk ke-2, B.b senar 11 dan A.b senar 6 bersamaan', () => {
  const e = by['cacarakan-1'].events.filter((x) => x.beat === 1).map((x) => [x.fingering.code, x.stringNumber]).sort(); assert.deepEqual(e, [['Ab', 6], ['Bb', 11]]);
  assert.equal(by['cacarakan-1'].rests.filter((x) => x.beat === 0).length, 2); // kedua baris diam pada ketuk pertama
});
ok('Cacarakan 2: kedua tangan bergantian (A.b ketuk 1,3; B.b ketuk 2,4)', () => {
  const e = by['cacarakan-2'].events.filter((x) => x.beat < 4).map((x) => [x.beat, x.fingering.code, x.stringNumber]);
  assert.deepEqual(e, [[0, 'Ab', 6], [1, 'Bb', 11], [2, 'Ab', 7], [3, 'Bb', 12]]);
});
ok('Cacarakan 3: anakrusis, lalu birama 1 mulai di ketuk 1', () => {
  const r = by['cacarakan-3'], at = (b) => r.events.filter((x) => Math.abs(x.beat - b) < 1e-9).map((x) => [x.fingering.code, x.stringNumber]).sort();
  assert.deepEqual(at(0), [['Ab', 6]]); assert.deepEqual(at(0.5), [['Ab', 7]]);          // anakrusis A.b [1 2]
  assert.deepEqual(at(1), [['Bb', 8]]); assert.deepEqual(at(1.5), [['Ab', 7]]);          // birama 1: B.b 3, A.b [0 2]
  assert.deepEqual(at(3.5), [['Ab', 5]]); assert.deepEqual(at(3), [['Ab', 6]]);          // A.b [1 5,]
});
ok('Cacarakan 6: titik bawah = senar tinggi (A.b 4, memetik senar 4)', () => {
  const e = by['cacarakan-6'].events.filter((x) => x.beat === 0).map((x) => [x.fingering.code, x.stringNumber]).sort(); assert.deepEqual(e, [['Ab', 4], ['Bb', 9]]);
});
ok('Cacarakan 7: ketuk bergaris ganda = 1/2 + 1/4 + 1/4', () => {
  const r = by['cacarakan-7'], b = r.events.filter((x) => x.fingering.code === 'Bb' && x.beat >= 3 && x.beat < 4);
  assert.deepEqual(b.map((x) => [x.beat, x.durationBeats, x.stringNumber]), [[3, 0.5, 9], [3.5, 0.25, 8], [3.75, 0.25, 7]]);
  assert.ok(r.events.some((x) => x.fingering.code === 'Ab' && x.beat === 0.5 && x.durationBeats === 0.25));
});
ok('layout null: tidak ada yang dibangun; layout tak dikenal: galat jelas', () => {
  assert.equal(buildAll({ layout: null }).every((b) => b.hidden), true);
  assert.match(buildPiece(cd.daftar[0], { layout: 'berurutan' }).errors[0], /belum didukung/);
});
console.log(`\n${n} kelompok uji lulus`);
