// RepertoirePlayer: waktu musikal (ketukan) + penjadwalan di jam AudioContext.
//  - Audio dijadwalkan sedikit ke depan (lookahead) lewat playString(id, v, when): tepat waktu, tidak bergantung rAF.
//  - Visual (getaran, warna, kode jari) dipicu dari antrean yang sama saat jam audio mencapai waktunya.
//  - Playhead = posisi ketukan dari jam audio yang sama. Tempo (bpm) diubah tanpa mengubah hubungan ritmis (data dalam ketukan).
import { audioNow, audioLatency, playString, cancelPending } from '../audio/engine.js';

export const LEAD_BEATS = -2, LOOKAHEAD = 0.12, TICK_MS = 25, DEFAULT_TEMPO = 80;
export class RepertoirePlayer {
  constructor(emit) { this.emit = emit; this.onState = null; this.rep = null; this.ev = []; this.total = 0; this.tempo = DEFAULT_TEMPO; this.timer = 0; this.raf = 0; this.q = []; this.reset(); }
  _set(s) { this.state = s; this.onState?.(s); }
  load(rep, tempo) { this.rep = rep; this.ev = rep.events.filter((e) => e.stringNumber).sort((a, b) => a.beat - b.beat); this.total = rep.totalBeats; this.tempo = tempo || rep.meta?.tempoBpm || DEFAULT_TEMPO; this.reset(); }
  get beat() { return this.state === 'playing' ? this.pos + (audioNow() - audioLatency() - this.t0) * this.tempo / 60 : this.pos; } // posisi playhead (ketukan)
  _stop() { clearInterval(this.timer); cancelAnimationFrame(this.raf); cancelPending(); this.q = []; }
  _anchor() { this.t0 = audioNow(); this.i = this.ev.findIndex((e) => e.beat >= this.pos); if (this.i < 0) this.i = this.ev.length; this.q = []; }
  reset() { this._stop(); this.pos = LEAD_BEATS; this.i = 0; this._set('stopped'); }
  play() {
    if (this.state === 'playing' || !this.ev.length) return; if (this.state === 'ended') this.reset();
    this._anchor(); this._set('playing'); this.timer = setInterval(() => this._sched(), TICK_MS); this._sched(); this.raf = requestAnimationFrame(this._vis);
  }
  pause() { if (this.state !== 'playing') return; const b = this.beat; this._stop(); this.pos = b; this._set('paused'); }
  seek(beats) { const playing = this.state === 'playing'; this.pos = Math.max(0, Math.min(this.total, beats)); cancelPending(); this.q = []; if (playing) this._anchor(); else if (this.state !== 'paused') this._set('paused'); }
  setTempo(bpm) { // ubah tempo simulasi tanpa melompat: jangkar ulang di posisi sekarang
    if (!(bpm > 0)) return; if (this.state === 'playing') { const b = this.beat; cancelPending(); this.pos = b; this.tempo = bpm; this._anchor(); } else this.tempo = bpm;
  }
  _sched() {
    const now = audioNow(), horizon = this.pos + (now + LOOKAHEAD - this.t0) * this.tempo / 60;
    while (this.i < this.ev.length && this.ev[this.i].beat <= horizon) {
      const e = this.ev[this.i++], when = this.t0 + (e.beat - this.pos) * 60 / this.tempo;
      playString(e.stringNumber, 0.8, when); this.q.push({ when, e });
    }
    if (this.beat >= this.total + 0.5 && !this.q.length) { this._stop(); this.pos = this.total; this._set('ended'); }
  }
  _vis = () => { // picu visual ketika jam audio (dikoreksi latensi keluaran) mencapai waktu petikan
    if (this.state !== 'playing') return; const n = audioNow() - audioLatency();
    while (this.q.length && this.q[0].when <= n) this.emit(this.q.shift().e);
    this.raf = requestAnimationFrame(this._vis);
  };
}
