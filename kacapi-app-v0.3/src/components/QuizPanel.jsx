// Mode Kuis (dari halaman Praktik v0.3), dipindah menjadi panel agar stage 3D dipakai bersama.
import { useEffect, useState } from 'react';
import { bus } from '../core/bus.js';
import { useAuth } from '../auth.jsx';
import { Link } from '../router.jsx';

const LV = { pemula: { pool: 10, len: 2, ch: 12, t: 5 }, menengah: { pool: 15, len: 3, ch: 9, t: 4 }, lanjutan: { pool: 20, len: 4, ch: 6, t: 3 } };
const p2 = (n) => String(n).padStart(2, '0');
const secsOf = (c) => (c.mode === 'tantangan' ? LV[c.level].ch : LV[c.level].len * LV[c.level].t + 4);
const make = (c) => Array.from({ length: c.n }, () => {
  const k = c.mode === 'tantangan' ? 1 : LV[c.level].len, q = [];
  while (q.length < k) { const x = 1 + Math.floor(Math.random() * LV[c.level].pool); if (q[q.length - 1] !== x) q.push(x); }
  return q;
});

export default function QuizPanel({ ready, onHint }) {
  const auth = useAuth(), [c, setC] = useState({ mode: 'tantangan', level: 'pemula', n: 5 });
  const [phase, setPhase] = useState('setup'), [qs, setQs] = useState([]), [qi, setQi] = useState(0), [prog, setProg] = useState(0);
  const [left, setLeft] = useState(0), [busy, setBusy] = useState(false), [fb, setFb] = useState(null), [r, setR] = useState({ b: 0, s: 0, sc: 0 });
  const t = qs[qi] || [];
  useEffect(() => { onHint?.(phase === 'run' && c.level === 'pemula' && !busy ? t[prog] : null); return () => onHint?.(null); }, [phase, busy, qi, prog]);

  const finish = (nr) => { setPhase('done'); auth.saveResult({ mode: c.mode, level: c.level, total: c.n, benar: nr.b, skor: nr.sc }); };
  const settle = (ok, msg) => {
    const nr = { b: r.b + (ok ? 1 : 0), s: r.s + (ok ? 0 : 1), sc: r.sc + (ok ? 10 + Math.min(5, Math.max(0, left)) : 0) };
    setR(nr); setBusy(true); setFb({ ok, msg });
    setTimeout(() => { if (qi + 1 >= c.n) finish(nr); else { setQi(qi + 1); setProg(0); setLeft(secsOf(c)); setBusy(false); setFb(null); } }, ok ? 700 : 1100);
  };
  useEffect(() => bus.on((ev) => {
    if (ev.type !== 'pluck' || phase !== 'run' || busy) return;
    if (ev.stringId !== t[prog]) settle(false, `Salah. Seharusnya senar ${p2(t[prog])}.`);
    else if (prog + 1 === t.length) settle(true, 'Benar!'); else setProg(prog + 1);
  }), [phase, busy, qi, prog, qs, left, r]);
  useEffect(() => { if (phase !== 'run' || busy) return; const i = setInterval(() => setLeft((l) => l - 1), 1000); return () => clearInterval(i); }, [phase, busy, qi]);
  useEffect(() => { if (phase === 'run' && !busy && left <= 0) settle(false, 'Waktu habis.'); }, [left]);

  const start = () => { setQs(make(c)); setQi(0); setProg(0); setR({ b: 0, s: 0, sc: 0 }); setLeft(secsOf(c)); setBusy(false); setFb(null); setPhase('run'); };
  const Sel = ({ k, opts }) => <select className="sel" value={c[k]} onChange={(e) => setC({ ...c, [k]: isNaN(e.target.value) ? e.target.value : +e.target.value })}>{opts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>;
  const acc = c.n ? Math.round((r.b / c.n) * 100) : 0;
  return (
    <div className="pcard" aria-live="polite">
      {phase === 'setup' && <>
        <h3>Pengaturan kuis</h3>
        <label>Mode<Sel k="mode" opts={[['tantangan', 'Random Challenge (satu senar)'], ['urutan', 'Random Sequence (urutan senar)']]} /></label>
        <label>Tingkat<Sel k="level" opts={[['pemula', 'Pemula (senar 01–10)'], ['menengah', 'Menengah (01–15)'], ['lanjutan', 'Lanjutan (01–20)']]} /></label>
        <label>Jumlah soal<Sel k="n" opts={[[5, '5 soal'], [10, '10 soal'], [15, '15 soal']]} /></label>
        <button className="pbtn gold" style={{ width: '100%' }} disabled={!ready} onClick={start}>Mulai Latihan</button>
        {!ready && <p className="pmuted">Muat audio dulu.</p>}
      </>}
      {phase === 'run' && <>
        <div className="hud"><span>Soal {qi + 1}/{c.n}</span><span>Skor {r.sc}</span><span>⏱ {Math.max(0, left)}s</span></div>
        <div className="bar"><i style={{ width: `${(qi / c.n) * 100}%` }} /></div>
        <div className="instr">Mainkan senar {t.map(p2).join(' – ')}.</div>
        <p className="pmuted">Berikutnya: senar {p2(t[prog])} ({prog}/{t.length})</p>
        <div className={'fb ' + (fb ? (fb.ok ? 'ok' : 'no') : '')}>{fb ? fb.msg : '\u00a0'}</div>
        <button className="pbtn" onClick={() => setPhase('setup')}>Hentikan</button>
      </>}
      {phase === 'done' && <>
        <h3>Hasil latihan</h3>
        <div className="res"><div><b>{r.sc}</b>Skor</div><div><b>{acc}%</b>Ketepatan</div><div><b>{r.b}</b>Benar</div><div><b>{r.s}</b>Salah</div></div>
        {!auth.user && <p className="pmuted">Hasil tidak tersimpan karena belum masuk.</p>}
        <div className="prow"><button className="pbtn gold" onClick={start}>Ulangi Latihan</button><Link to="" className="pbtn">Kembali ke Beranda</Link></div>
      </>}
    </div>
  );
}
