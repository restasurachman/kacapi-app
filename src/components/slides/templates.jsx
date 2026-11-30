// Template slide (semua dirender lewat kode: HTML/CSS/SVG). Setiap template menerima `slide` dari data.
import { useState } from 'react';
import AnatomyViewer from '../../scene/AnatomyViewer.jsx';
import cfg from '../../config/strings.config.json';
import { anatomi } from '../../content/materi.js';
import { Link } from '../../router.jsx';

const Head = ({ s }) => <header className="sl-head"><h2>{s.title}</h2>{s.subtitle && <p className="sl-sub">{s.subtitle}</p>}</header>;
const Note = ({ s }) => s.caption || s.source ? <p className="sl-cap">{s.caption}{s.source && ` Sumber: ${s.source}`}</p> : null;

export function TitleSlide({ s }) {
  return (
    <div className="sl-title">
      <div><h1>{s.title}</h1><p className="sl-sub">{s.subtitle}</p>{s.content?.map((t) => <p key={t}>{t}</p>)}</div>
      <svg viewBox="0 0 260 200" className="sl-art" role="img" aria-label="Ilustrasi skema kacapi dengan senar">
        <rect x="20" y="30" width="220" height="140" rx="16" fill="rgba(255,255,255,.08)" stroke="#E7B65C" strokeWidth="2" />
        {Array.from({ length: 12 }, (_, i) => <line key={i} x1="46" x2="214" y1={48 + i * 9.5} y2={48 + i * 9.5} stroke={i > 7 ? '#E7B65C' : '#fff'} strokeWidth="1.4" opacity=".85" />)}
        <rect x="40" y="42" width="6" height="116" rx="3" fill="#E7B65C" />
      </svg>
    </div>
  );
}

export function TextSlide({ s }) {
  return <div className="sl-text"><Head s={s} /><div className="sl-body">{s.content.map((t) => <p key={t}>{t}</p>)}</div>
    {s.points?.length > 0 && <ul>{s.points.map((p) => <li key={p}>{p}</li>)}</ul>}<Note s={s} /></div>;
}

export function TimelineSlide({ s }) {
  const empty = !s.items?.length;
  return (
    <div><Head s={s} />
      <ol className={'sl-tl' + (empty ? ' empty' : '')}>
        {(empty ? [0, 1, 2] : s.items).map((it, i) => <li key={i}><span className="dot" aria-hidden="true" />
          {empty ? <em>Menunggu sumber sejarah</em> : <><b>{it.when}</b><strong>{it.title}</strong><p>{it.text}</p></>}</li>)}
      </ol>
      {empty && s.note && <p className="sl-ph">{s.note}</p>}<Note s={s} />
    </div>
  );
}

export function GridSlide({ s }) {
  return (
    <div><Head s={s} />
      {s.items?.length ? <div className="sl-grid">{s.items.map((it, i) => <div className="sl-card" key={i}>{it.badge && <span className="sl-badge">{it.badge}</span>}{it.title && <h3>{it.title}</h3>}<p>{it.text}</p></div>)}</div>
        : <div className="sl-card dashed"><p>{s.note}</p></div>}
      <Note s={s} />
    </div>
  );
}

const BAR = (i, n) => 60 + (140 * i) / (n - 1); // tinggi relatif senar (ilustrasi)
function StringsDiagram() {
  const n = cfg.strings.length;
  return (
    <div className="sl-scroll"><svg viewBox="0 0 800 270" className="sl-svg" role="img" aria-label="Diagram 20 senar dari terpendek ke terpanjang">
      {cfg.strings.map((st, i) => { const h = BAR(i, n), x = 40 + i * 37, bass = st.group === 'bass'; return (
        <g key={st.id}><rect x={x} y={230 - h} width="14" height={h} rx="7" fill={bass ? '#E7B65C' : '#673AB7'} />
          <text x={x + 7} y="250" textAnchor="middle" fontSize="13" fontWeight="600" fill="#32175E">{String(st.id).padStart(2, '0')}</text>
          <text x={x + 7} y={222 - h} textAnchor="middle" fontSize="10" fill="#77708A">{st.solfege}</text></g>); })}
    </svg></div>
  );
}

const SP = { x: 70 }; // posisi bagian pada skema (perkiraan)
const ys = (n, a = 62, d = 22) => Array.from({ length: n }, (_, i) => a + i * d);
function PartsDiagram() {
  const [sel, setSel] = useState(null), p = anatomi.find((a) => a.id === sel);
  const on = (id) => (sel === null || sel === id ? 1 : 0.2), hl = (id) => (sel === id ? '#E7B65C' : '#673AB7');
  const B = ({ id, x, y }) => <g onClick={() => setSel(sel === id ? null : id)} style={{ cursor: 'pointer' }}><circle cx={x} cy={y} r="11" fill={sel === id ? '#E7B65C' : '#32175E'} /><text x={x} y={y + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill={sel === id ? '#32175E' : '#fff'}>{anatomi.findIndex((a) => a.id === id) + 1}</text></g>;
  return (
    <div className="sl-parts">
      <div className="sl-scroll"><svg viewBox="0 0 520 290" className="sl-svg" role="img" aria-label="Skema bagian-bagian kacapi">
        <rect x="40" y="36" width="440" height="220" rx="24" fill="#F3EDFB" stroke={hl('resonator')} strokeWidth={sel === 'resonator' ? 4 : 2} opacity={on('resonator')} />
        <g opacity={on('pureut')}>{ys(8, 58, 20).map((y) => <circle key={y} cx={SP.x} cy={y} r="6" fill={hl('pureut')} />)}</g>
        <rect x="112" y="52" width="8" height="188" rx="3" fill={hl('tumpangsari')} opacity={on('tumpangsari')} />
        <g opacity={on('dawai')}>{ys(8).map((y) => <line key={y} x1="120" x2="400" y1={y + 12} y2={y + 12} stroke={hl('dawai')} strokeWidth="2" />)}</g>
        <g opacity={on('inang')}>{ys(8).map((y, i) => <rect key={y} x={394 + (i % 2) * 8} y={y + 6} width="12" height="12" rx="2" transform={`rotate(45 ${400 + (i % 2) * 8} ${y + 12})`} fill={hl('inang')} />)}</g>
        <g opacity={on('mataitik')}>{ys(8).map((y) => <circle key={y} cx="436" cy={y + 12} r="5" fill="none" stroke={hl('mataitik')} strokeWidth="2.5" />)}</g>
        <g opacity={on('pakukecil')}>{ys(8).map((y) => <circle key={y} cx="462" cy={y + 12} r="2.5" fill={hl('pakukecil')} />)}<rect x="454" y="52" width="16" height="188" rx="6" fill="none" stroke={hl('pakukecil')} strokeDasharray="4 3" /></g>
        <B id="resonator" x={60} y={20} /><B id="pureut" x={SP.x} y={272} /><B id="tumpangsari" x={116} y={272} /><B id="dawai" x={260} y={272} /><B id="inang" x={402} y={272} /><B id="mataitik" x={436} y={20} /><B id="pakukecil" x={462} y={272} />
      </svg></div>
      <div className="sl-side">
        <div className="sl-chips">{anatomi.map((a, i) => <button key={a.id} aria-pressed={sel === a.id} onClick={() => setSel(sel === a.id ? null : a.id)}><b>{i + 1}</b>{a.nama}</button>)}</div>
        <div className="sl-detail" aria-live="polite">{p ? <><h3>{p.nama}</h3><p>{p.fungsi}</p></> : <p className="empty">Pilih satu bagian pada daftar atau skema.</p>}</div>
      </div>
    </div>
  );
}

export function DiagramSlide({ s }) {
  return (
    <div><Head s={s} />
      {s.stats && <div className="sl-stats">{s.stats.map(([v, l]) => <div key={l}><b>{v}</b>{l}</div>)}</div>}
      {s.variant === 'strings' ? <StringsDiagram /> : <PartsDiagram />}<Note s={s} />
    </div>
  );
}

export function ComparisonSlide({ s }) {
  return (
    <div><Head s={s} />
      <div className="sl-cmp">{s.columns.map((c) => <section key={c.label} className={'sl-col ' + c.tone}><h3>{c.label}</h3>
        <dl>{c.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></section>)}</div>
      <Note s={s} />
    </div>
  );
}

export function InteractiveSlide({ s }) {
  const [sel, setSel] = useState(null), p = anatomi.find((a) => a.id === sel), tog = (id) => setSel((c) => (c === id ? null : id));
  return (
    <div className="sl-int">
      <div className="sl-int-l"><Head s={s} />
        <div className="sl-chips">{anatomi.map((a) => <button key={a.id} aria-pressed={sel === a.id} onClick={() => tog(a.id)}>{a.nama}</button>)}</div>
        <div className="sl-detail" aria-live="polite">{p ? <><h3>{p.nama}</h3><p>{p.fungsi}</p></> : <p className="empty">Ketuk bagian pada model atau pilih dari daftar.</p>}</div>
        {s.cta && <Link to={s.cta.to} className="btn sm" style={{ marginTop: 10 }}>{s.cta.label}</Link>}
      </div>
      <div className="sl-3d" data-noswipe><AnatomyViewer sel={sel} onSelect={tog} /></div>
    </div>
  );
}
