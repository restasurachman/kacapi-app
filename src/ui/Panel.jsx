import { useEffect, useRef, useState } from 'react';
import cfg from '../config/strings.config.json';
import songs from '../config/songs.json';
import { bus, firePlay } from '../core/bus.js';
import { parseSong } from '../core/songs.js';
import { setVolume } from '../audio/engine.js';

const byId = Object.fromEntries(cfg.strings.map((s) => [s.id, s]));
const order = [...cfg.strings].sort((a, b) => b.id - a.id); // kiri ke kanan: nada rendah ke tinggi (La4 ... Da1)
const lane = Object.fromEntries(order.map((s, i) => [s.id, i]));
const key = (c) => c.replace('Key', '').replace('BracketLeft', '[').replace('BracketRight', ']');
const LOOK = 3000; // ms ke depan yang tampil di roll
const btn = { background: '#3a2c1d', color: '#f3e7d3', border: '1px solid #6b4a2a', borderRadius: 6, padding: '4px 10px', font: '13px system-ui' };

export default function Panel() {
  const [vol, setVol] = useState(90), [muted, setMuted] = useState(false);
  const [sel, setSel] = useState(0), [bpm, setBpm] = useState(songs[0].bpm), [playing, setPlaying] = useState(false);
  const [flash, setFlash] = useState({});
  const song = useRef(null), cv = useRef(null), ptr = useRef(new Map());

  useEffect(() => setVolume(muted ? 0 : vol / 100), [vol, muted]);
  useEffect(() => bus.on((ev) => {
    setFlash((f) => ({ ...f, [ev.stringId]: 1 }));
    setTimeout(() => setFlash((f) => { const n = { ...f }; delete n[ev.stringId]; return n; }), 140);
  }), []);

  useEffect(() => { // roll nada: not jatuh menuju strip; juga penjadwal lagu
    let raf; const g = cv.current.getContext('2d');
    const loop = () => {
      const c = cv.current, r = c.getBoundingClientRect(), dpr = devicePixelRatio || 1;
      if (c.width !== Math.round(r.width * dpr)) { c.width = Math.round(r.width * dpr); c.height = Math.round(r.height * dpr); }
      const W = c.width, H = c.height, lw = W / 20; g.clearRect(0, 0, W, H);
      g.strokeStyle = '#ffffff18'; for (let i = 1; i < 20; i++) { g.beginPath(); g.moveTo(i * lw, 0); g.lineTo(i * lw, H); g.stroke(); }
      const s = song.current;
      if (s) {
        const now = performance.now() - s.t0;
        while (s.i < s.ev.length && s.ev[s.i].t <= now) { s.ev[s.i].ids.forEach((id) => firePlay(byId[id], 'song', 0.8)); s.i++; }
        for (const e of s.ev) {
          if (e.t > now + LOOK) break; if (e.t + e.d < now) continue;
          const bot = H - Math.max(0, (e.t - now) / LOOK) * H, top = bot - Math.max(6, (e.d / LOOK) * H);
          e.ids.forEach((id) => { g.fillStyle = byId[id].group === 'bass' ? '#4aa3e8' : '#e8b04a'; g.fillRect(lane[id] * lw + 2, top, lw - 4, bot - top); });
        }
        if (now > s.end + 500) { song.current = null; setPlaying(false); }
      }
      raf = requestAnimationFrame(loop);
    };
    loop(); return () => cancelAnimationFrame(raf);
  }, []);

  const play = () => { const p = parseSong(songs[sel].notes, bpm); song.current = { ev: p.events, i: 0, end: p.end, t0: performance.now() + 1500 }; setPlaying(true); };
  const stop = () => { song.current = null; setPlaying(false); };
  const laneOf = (e) => { const r = e.currentTarget.getBoundingClientRect(); return Math.min(19, Math.max(0, Math.floor(((e.clientX - r.left) / r.width) * 20))); };
  const src = (e) => (e.pointerType === 'touch' ? 'touch' : 'mouse');
  const down = (e) => { e.currentTarget.setPointerCapture(e.pointerId); const l = laneOf(e); ptr.current.set(e.pointerId, l); firePlay(order[l], src(e)); };
  const move = (e) => { if (!ptr.current.has(e.pointerId)) return; const l = laneOf(e); if (l !== ptr.current.get(e.pointerId)) { ptr.current.set(e.pointerId, l); firePlay(order[l], src(e)); } };
  const up = (e) => ptr.current.delete(e.pointerId);

  return (
    <div style={{ background: '#1d1813', color: '#f3e7d3', font: '13px system-ui', padding: '6px 8px', userSelect: 'none', touchAction: 'none' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', marginBottom: 6 }}>
        <label>Volume <input type="range" min="0" max="100" value={vol} onChange={(e) => setVol(+e.target.value)} /> {vol}%</label>
        <button style={btn} onClick={() => setMuted(!muted)}>{muted ? 'Suara mati' : 'Bisukan'}</button>
        <select value={sel} disabled={playing} onChange={(e) => { setSel(+e.target.value); setBpm(songs[+e.target.value].bpm); }} style={{ ...btn, maxWidth: 260 }}>
          {songs.map((s, i) => <option key={i} value={i}>{s.title}</option>)}
        </select>
        <button style={btn} onClick={playing ? stop : play}>{playing ? 'Berhenti' : 'Putar lagu'}</button>
        <label>Tempo <input type="range" min="40" max="200" value={bpm} disabled={playing} onChange={(e) => setBpm(+e.target.value)} /> {bpm}</label>
      </div>
      <div style={{ fontSize: 11, opacity: 0.7, marginBottom: 4 }}>{songs[sel].catatan} Susunan: nada rendah (kiri) ke tinggi (kanan). Kuning = string, biru = bass.</div>
      <canvas ref={cv} style={{ width: '100%', height: 120, display: 'block', background: '#120f0b', borderRadius: '6px 6px 0 0' }} />
      <div onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} style={{ display: 'flex', height: 56, touchAction: 'none' }}>
        {order.map((s) => (
          <div key={s.id} style={{ flex: 1, minWidth: 0, textAlign: 'center', fontSize: 10, lineHeight: '13px', paddingTop: 4, boxSizing: 'border-box',
            border: '1px solid #00000066', borderRadius: '0 0 4px 4px', color: '#1d1813',
            background: flash[s.id] ? '#ffd27a' : s.group === 'bass' ? '#9fc8ea' : '#f3e7d3' }}>
            <b>{s.solfege}</b><br />{String(s.id).padStart(2, '0')}<br /><span style={{ opacity: 0.6 }}>{key(s.keyCode)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
