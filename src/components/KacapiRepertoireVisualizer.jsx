// KacapiRepertoireVisualizer: lajur 20 senar (kiri ke kanan: 20...1). Sumbu waktu = KETUKAN (konsisten walau tempo diubah).
// Menampilkan garis birama, blok event, kode penjarian (teks kecil), playhead. Bukan kuis, tanpa penilaian. Hanya MEMBACA player.beat.
import { useEffect, useRef } from 'react';
import cfg from '../config/strings.config.json';
import { firePlay } from '../core/bus.js';
import { BASS_FROM } from '../config/modes.js';

const ORDER = [...cfg.strings].sort((a, b) => b.id - a.id); // 20, 19, ..., 1 (urutan tetap proyek)
const LOOK = 4, LAB = 46; // ketukan terlihat di atas playhead; tinggi strip label
export const fmt = (sec) => { const s = Math.max(0, Math.floor(sec)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const p2 = (n) => String(n).padStart(2, '0');
const STATUS = { demo: 'Latihan contoh', 'perlu-validasi': 'Perlu validasi', terkonfirmasi: 'Terkonfirmasi' };

export default function KacapiRepertoireVisualizer({ player, rep }) {
  const cv = useRef(), repRef = useRef(rep); repRef.current = rep;
  useEffect(() => {
    let raf; const g = cv.current.getContext('2d');
    const loop = () => {
      raf = requestAnimationFrame(loop);
      const c = cv.current, r = c.getBoundingClientRect(); if (!r.width) return; // panel tersembunyi: lewati gambar
      const dpr = devicePixelRatio || 1, w = Math.round(r.width * dpr), h = Math.round(r.height * dpr);
      if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      const W = r.width, H = r.height, lw = W / 20, play = (H - LAB) * 0.78, px = play / LOOK, now = player.beat, R = repRef.current, act = new Set();
      const y = (b) => play - (b - now) * px;
      g.clearRect(0, 0, W, H);
      for (let i = 0; i < 20; i++) { g.fillStyle = i % 2 ? 'rgba(255,255,255,.025)' : 'rgba(255,255,255,.055)'; g.fillRect(i * lw, 0, lw, H - LAB); }
      g.lineWidth = 1; g.strokeStyle = 'rgba(255,255,255,.07)'; // garis ketuk
      for (let b = Math.ceil(now - 2); b < now + LOOK + 1; b++) { if (b < 0) continue; g.beginPath(); g.moveTo(0, y(b)); g.lineTo(W, y(b)); g.stroke(); }
      g.textAlign = 'left'; g.font = '10px Inter,sans-serif';
      if (R) for (const b of R.bars) { // garis birama + nomor
        const yy = y(b.startBeat); if (yy < 0 || yy > H - LAB) continue;
        g.strokeStyle = 'rgba(196,181,253,.55)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(0, yy); g.lineTo(W, yy); g.stroke();
        g.fillStyle = '#c4b5fd'; g.fillText(`Birama ${b.bar}`, 4, yy - 3);
      }
      g.textAlign = 'center';
      if (R) for (const e of R.events) {
        const bot = y(e.beat), bh = Math.max(11, e.durationBeats * px - 1), top = bot - bh;
        if (top > H - LAB || bot < 0) continue;
        const on = now >= e.beat && now < e.beat + Math.max(e.durationBeats, 0.3), done = now >= e.beat + Math.max(e.durationBeats, 0.3), bass = e.stringNumber >= BASS_FROM;
        if (on) act.add(e.stringNumber);
        g.save(); if (on) { g.shadowColor = '#FFE8A3'; g.shadowBlur = 14; }
        g.fillStyle = on ? '#FFE8A3' : done ? 'rgba(167,139,250,.3)' : bass ? '#8B7BE8' : '#E7B65C';
        const y0 = Math.max(0, top), y1 = Math.min(bot, H - LAB), x = (20 - e.stringNumber) * lw;
        g.beginPath(); g.roundRect(x + 3, y0, lw - 6, Math.max(2, y1 - y0), 4); g.fill(); g.restore();
        if (e.fingering && bh >= 11 && top >= 0 && bot <= H - LAB) { // kode penjarian (Aa, Ab, Ba, ...)
          g.fillStyle = on || !bass && !done ? '#32175E' : done ? '#e8e0ff' : '#fff'; g.font = '700 10px Inter,sans-serif'; g.fillText(e.fingering.code, x + lw / 2, bot - bh / 2 + 3.5);
        }
      }
      g.fillStyle = '#E7B65C'; g.fillRect(0, play - 1, W, 2); // playhead
      g.beginPath(); g.moveTo(0, play - 6); g.lineTo(8, play); g.lineTo(0, play + 6); g.moveTo(W, play - 6); g.lineTo(W - 8, play); g.lineTo(W, play + 6); g.fill();
      ORDER.forEach((s, i) => {
        const a = act.has(s.id), x = i * lw;
        g.fillStyle = a ? '#E7B65C' : s.id >= BASS_FROM ? '#2d2160' : '#1e1436'; g.fillRect(x + 1, H - LAB, lw - 2, LAB - 2);
        g.fillStyle = a ? '#32175E' : '#fff'; g.font = '700 15px Inter,sans-serif'; g.fillText(p2(s.id), x + lw / 2, H - LAB + 20);
        g.fillStyle = a ? '#32175E' : '#b9acd8'; g.font = '11px Inter,sans-serif'; g.fillText(s.solfege, x + lw / 2, H - LAB + 36);
      });
      if (!R) { g.fillStyle = '#b9acd8'; g.font = '14px Inter,sans-serif'; g.fillText('Pilih repertoar untuk memulai.', W / 2, play / 2); }
    };
    loop(); return () => cancelAnimationFrame(raf);
  }, [player]);
  const tap = (e) => { // strip label juga bisa dipetik (bermain bebas / layar sentuh)
    const r = e.currentTarget.getBoundingClientRect(), y = e.clientY - r.top, i = Math.min(19, Math.max(0, Math.floor(((e.clientX - r.left) / r.width) * 20)));
    if (y > r.height - LAB) firePlay(ORDER[i], e.pointerType === 'touch' ? 'touch' : 'mouse');
  };
  return (
    <div className="vis">
      <div className="vinfo"><b>{rep?.title || 'Belum ada repertoar'}</b>
        {rep && <><span className="vchip">{STATUS[rep.status] || rep.status}</span><span>{rep.events.length} petikan{rep.bars.length ? ` · ${rep.bars.length} birama` : ''} · {rep.totalBeats.toFixed(rep.totalBeats % 1 ? 2 : 0)} ketuk</span></>}
        {rep?.catatan && <em>{rep.catatan}</em>}</div>
      {rep && !rep.playable && <ul className="perr">{[...rep.errors, ...rep.pending].slice(0, 5).map((x) => <li key={x}>{x}</li>)}<li>Data belum lengkap, repertoar ini tidak dapat diputar.</li></ul>}
      <div className="vscroll"><div className="vin"><canvas ref={cv} className="vcv" onPointerDown={tap} role="img" aria-label="Visualisasi event petikan 20 senar, urutan 20 sampai 1" /></div></div>
      <div className="vleg"><i className="a" /> belum jalan <i className="b" /> bass (13–20) <i className="c" /> aktif <i className="d" /> selesai · kiri ke kanan 20 → 1 · teks pada blok = kode penjarian · ketuk label untuk memetik</div>
    </div>
  );
}

export function RepertoireControls({ player, reps, idx, setIdx, rep, state, ready, show, setShow, vol, setVol, tempo, setTempo }) {
  const slider = useRef(), tm = useRef(), drag = useRef(false);
  useEffect(() => {
    let raf; const l = () => {
      raf = requestAnimationFrame(l);
      if (slider.current && !drag.current) { slider.current.max = player.total; slider.current.value = Math.max(0, player.beat); }
      if (tm.current) tm.current.textContent = `${fmt(Math.max(0, player.beat) * 60 / player.tempo)} / ${fmt(player.total * 60 / player.tempo)}`;
    }; l(); return () => cancelAnimationFrame(raf);
  }, [player]);
  const main = state === 'playing' ? 'Jeda' : state === 'paused' ? 'Lanjut' : 'Putar', orig = rep?.meta?.tempoBpm;
  return (
    <div className="vbar">
      <select value={idx} onChange={(e) => setIdx(+e.target.value)} aria-label="Pilih repertoar">{reps.map((r, i) => <option key={r.id} value={i}>{r.title}</option>)}</select>
      <button className="pbtn gold" disabled={!ready || !rep?.playable} onClick={() => (state === 'playing' ? player.pause() : player.play())}>{main}</button>
      <button className="pbtn" onClick={() => player.reset()}>Reset</button>
      <input ref={slider} className="vseek" type="range" min="0" step="0.25" defaultValue="0" aria-label="Posisi waktu"
        onPointerDown={() => (drag.current = true)} onPointerUp={() => (drag.current = false)} onPointerCancel={() => (drag.current = false)} onChange={(e) => player.seek(+e.target.value)} />
      <span ref={tm} className="vtime">0:00 / 0:00</span>
      <label className="pvol">Tempo simulasi<input type="range" min="40" max="200" step="1" value={tempo} onChange={(e) => setTempo(+e.target.value)} aria-label="Tempo simulasi" /><b>{tempo}</b> bpm</label>
      <span className="vtime" title="Tempo asli materi">{orig ? `Tempo contoh: ${orig} bpm` : 'Tempo asli: belum ditetapkan'}</span>
      <label className="pvol">Volume<input type="range" min="0" max="1" step="0.05" value={vol} onChange={(e) => setVol(+e.target.value)} aria-label="Volume" /></label>
      <button className="pbtn" aria-expanded={show} onClick={() => setShow(!show)}>{show ? 'Sembunyikan panel' : 'Tampilkan panel'}</button>
    </div>
  );
}
