// LearningSlideViewer: satu slide aktif, navigasi manual (titik/nomor, tombol, panah keyboard, swipe). Tanpa autoplay.
import { useEffect, useRef, useState } from 'react';
import { TitleSlide, TextSlide, TimelineSlide, GridSlide, DiagramSlide, ComparisonSlide, InteractiveSlide } from './templates.jsx';
import SlideFrame from './SlideFrame.jsx';
import { DRAF } from '../../content/materi.js';
import '../../styles/slides.css';

const TEMPLATES = { title: TitleSlide, text: TextSlide, timeline: TimelineSlide, grid: GridSlide, diagram: DiagramSlide, comparison: ComparisonSlide, interactive: InteractiveSlide };
const STATUS = { draf: DRAF, placeholder: 'Materi belum diisi: menunggu bahan ajar.' };
const p2 = (n) => String(n).padStart(2, '0');

export function SlideRenderer({ slide, index = 0, total = 0 }) {
  const T = TEMPLATES[slide.type];
  if (!T) return <p className="empty">Tipe slide tidak dikenal: {slide.type}</p>;
  return <><SlideFrame slide={slide} index={index} total={total}><T s={slide} /></SlideFrame>{STATUS[slide.status] && <span className="chip sl-status">{STATUS[slide.status]}</span>}</>;
}
export const SlideProgress = ({ i, n }) => <div className="sl-prog" role="progressbar" aria-label="Kemajuan materi" aria-valuemin={1} aria-valuemax={n} aria-valuenow={i + 1}><i style={{ width: `${((i + 1) / n) * 100}%` }} /></div>;
export function SlideIndicator({ slides, i, go }) {
  const numeric = slides.length > 12; // banyak slide: pakai angka agar tetap ringkas
  return (
    <nav className="sl-dots" aria-label="Daftar slide">
      {slides.map((s, k) => <button key={s.id} className={numeric ? 'num' : ''} aria-label={`Slide ${k + 1}: ${s.title}`} aria-current={k === i ? 'true' : undefined} onClick={() => go(k)}>
        {numeric ? k + 1 : <span />}</button>)}
    </nav>
  );
}

export default function LearningSlideViewer({ slides, label = 'Materi' }) {
  const [i, setI] = useState(0), [dir, setDir] = useState(1), n = slides.length, s = slides[i], start = useRef(null);
  const step = (d) => { setDir(d); setI((c) => Math.max(0, Math.min(n - 1, c + d))); };
  const go = (k) => { setDir(k > i ? 1 : -1); setI(k); };
  useEffect(() => {
    const f = (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
      if (e.key === 'ArrowRight') step(1); else if (e.key === 'ArrowLeft') step(-1);
      else if (e.key === 'Home') go(0); else if (e.key === 'End') go(n - 1);
    };
    addEventListener('keydown', f); return () => removeEventListener('keydown', f);
  }, [n, i]);
  const down = (e) => { if (e.pointerType === 'touch' && !e.target.closest('[data-noswipe]')) start.current = { x: e.clientX, y: e.clientY }; };
  const up = (e) => {
    const a = start.current; start.current = null; if (!a) return;
    const dx = e.clientX - a.x, dy = e.clientY - a.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > 1.5 * Math.abs(dy)) step(dx < 0 ? 1 : -1);
  };
  return (
    <section className="sv" role="region" aria-roledescription="carousel" aria-label={label}>
      <div className="sv-stage" onPointerDown={down} onPointerUp={up} onPointerCancel={() => (start.current = null)}>
        <div key={s.id} className={'sl ' + s.type} data-dir={dir} role="group" aria-roledescription="slide" aria-label={`${i + 1} dari ${n}: ${s.title}`}>
          <SlideRenderer slide={s} index={i} total={n} />
        </div>
      </div>
      <div className="sv-bar">
        <button className="btn out sm" onClick={() => step(-1)} disabled={i === 0} aria-label="Slide sebelumnya">‹ Sebelumnya</button>
        <div className="sv-mid"><SlideIndicator slides={slides} i={i} go={go} /><span className="sv-count" aria-hidden="true">{p2(i + 1)} / {p2(n)}</span></div>
        <button className="btn sm" onClick={() => step(1)} disabled={i === n - 1} aria-label="Slide berikutnya">Berikutnya ›</button>
      </div>
      <SlideProgress i={i} n={n} />
      <div className="sr" aria-live="polite">{`Slide ${i + 1} dari ${n}: ${s.title}`}</div>
    </section>
  );
}