import cfg from '../config/strings.config.json';
let ctx, master; const buffers = {}, voices = {};
export const audioReady = () => !!ctx && Object.keys(buffers).length === cfg.strings.length;
export async function initAudio(onProgress) {
  if (ctx) { await ctx.resume(); onProgress(1); return; } // sudah dimuat (kembali ke tab Praktik)
  ctx = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' });
  await ctx.resume(); // harus dipanggil dari gestur pengguna
  const comp = ctx.createDynamicsCompressor();
  master = ctx.createGain(); master.gain.value = 0.9;
  master.connect(comp); comp.connect(ctx.destination);
  const m4a = document.createElement('audio').canPlayType('audio/mp4; codecs="mp4a.40.2"') !== '';
  let done = 0;
  await Promise.all(cfg.strings.map(async (s) => {
    const res = await fetch(m4a ? s.sampleUrl : s.sampleFallbackUrl);
    buffers[s.id] = await ctx.decodeAudioData(await res.arrayBuffer());
    onProgress(++done / cfg.strings.length);
  }));
}
let pending = []; // petikan yang sudah dijadwalkan di jam audio tetapi belum berbunyi
export const audioNow = () => (ctx ? ctx.currentTime : 0);
export const audioLatency = () => (ctx ? (ctx.outputLatency || ctx.baseLatency || 0) : 0);
// when: waktu jam AudioContext (detik). Tanpa when = sekarang (masukan manual).
export function playString(id, velocity = 0.8, when) {
  const b = buffers[id]; if (!b) return;
  const t = Math.max(when ?? 0, ctx.currentTime), old = voices[id];
  if (old) { old.g.gain.cancelScheduledValues(t); old.g.gain.setTargetAtTime(0, t, 0.01); old.src.stop(t + 0.08); } // choke senar yang sama pada saat petikan baru
  const s = cfg.strings.find((x) => x.id === id);
  const src = ctx.createBufferSource(); src.buffer = b;
  const g = ctx.createGain(); g.gain.value = (0.5 + 0.5 * velocity) * 10 ** ((s.gainDb || 0) / 20);
  src.connect(g); g.connect(master); src.start(t);
  voices[id] = { src, g }; src.onended = () => { if (voices[id]?.src === src) delete voices[id]; pending = pending.filter((p) => p.src !== src); };
  if (when !== undefined) pending.push({ src, t });
}
export function cancelPending() { // jeda/seek/ubah tempo: batalkan yang belum berbunyi
  const n = ctx ? ctx.currentTime : 0; pending.forEach((p) => { if (p.t > n) { try { p.src.stop(); } catch { /* sudah berhenti */ } } }); pending = [];
}
export function setVolume(v) { if (master) master.gain.setTargetAtTime(v, ctx.currentTime, 0.02); }
