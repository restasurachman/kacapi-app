import { useState } from 'react';
import AnatomyViewer from '../scene/AnatomyViewer.jsx';
import { anatomi, konsepKWA, teknikPenjarian, polaIringan, kodePenjarian as kp, DRAF, SUMBER_TEKNIK } from '../content/materi.js';
import { Link } from '../router.jsx';

export { default as Intro } from './Intro.jsx'; // halaman Pengenalan kini berupa presentasi slide (lihat Intro.jsx)

export function Anatomy() {
  const [sel, setSel] = useState(null), [rk, setRk] = useState(0), [view, setView] = useState('atas'), p = anatomi.find((a) => a.id === sel);
  const look = (v) => { setView(v); setRk((n) => n + 1); };
  const tog = (id) => { if (id === 'bottomhole' && sel !== id) look('bawah'); setSel((c) => (c === id ? null : id)); };
  return (
    <div className="wrap">
      <h1>Anatomi Kacapi</h1><p className="muted">Putar dengan menggeser, perbesar dengan scroll atau cubit, lalu pilih bagian di model atau di daftar.</p>
      <div className="grid" style={{ gridTemplateColumns: 'minmax(0,1.6fr) minmax(0,1fr)' }}>
        <div className="view t"><AnatomyViewer sel={sel} onSelect={tog} resetKey={rk} view={view} /></div>
        <div>
          <div className="btns" style={{ marginTop: 0 }}><button className="btn out sm" onClick={() => { look('atas'); setSel(null); }}>Reset tampilan</button><button className="btn out sm" aria-pressed={view === 'bawah'} onClick={() => look('bawah')}>Lihat dari bawah</button></div>
          <div className="parts">{anatomi.map((a) => <button key={a.id} aria-pressed={sel === a.id} onClick={() => tog(a.id)}>{a.nama}</button>)}</div>
          <div className="card" aria-live="polite">{p ? <><h3>{p.nama}</h3><p>{p.fungsi}</p>{p.markerNote && <span className="chip">{p.markerNote}</span>}</> : <p className="empty">Pilih satu bagian untuk melihat nama dan fungsinya.</p>}</div>
          <p><span className="chip">{DRAF}</span></p>
        </div>
      </div>
    </div>
  );
}

const decode = (t) => { const m = /^([AB])([a-e])$/.exec(t); return m ? `${kp.jari[m[2]]} ${kp.tangan[m[1]].split(' ')[1]}` : null; };
function Penjarian() {
  const [txt, setTxt] = useState('Aa Bb Ac');
  return (
    <>
      <p>Kode penjarian: huruf besar untuk tangan, huruf kecil untuk jari.</p>
      <table><tbody>{[...Object.entries(kp.tangan), ...Object.entries(kp.jari)].map(([k, v]) => <tr key={k}><td>{k}</td><td>{v}</td></tr>)}</tbody></table>
      <p style={{ marginTop: 12 }}>Contoh: {kp.contoh.map((c) => `${c} = ${decode(c)}`).join(', ')}.</p>
      <h3>Baca urutan kode</h3>
      <input className="sel" style={{ maxWidth: 360 }} value={txt} onChange={(e) => setTxt(e.target.value)} aria-label="Urutan kode" />
      <ol>{txt.split(/[\s,]+/).filter(Boolean).map((t, i) => <li key={i}>{t}: {decode(t) || <span className="err">kode tidak dikenal</span>}</li>)}</ol>
    </>
  );
}
function Demo({ item, nama }) { // satu foto, video, atau video YouTube
  const [gagal, setGagal] = useState(false), cap = item.keterangan;
  let isi;
  if (item.jenis === 'youtube') isi = <iframe className="demo-yt" src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(item.id)}`} title={cap || `Video ${nama}`} loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />;
  else if (gagal) isi = <div className="slot">File tidak dapat dimuat: {item.src}</div>;
  else if (item.jenis === 'video') isi = <video src={item.src} poster={item.poster} controls playsInline preload="metadata" onError={() => setGagal(true)} />;
  else isi = <img src={item.src} alt={cap || `Foto teknik ${nama}`} loading="lazy" onError={() => setGagal(true)} />;
  return <figure className="demo">{isi}{cap && <figcaption>{cap}</figcaption>}</figure>;
}
const DemoList = ({ items, nama }) => (items?.length ? <div className="demos">{items.map((d) => <Demo key={nama + (d.src || d.id)} item={d} nama={nama} />)}</div> : <div className="slot">Foto atau video demonstrasi belum tersedia.</div>);

const ITEMS = [
  { id: 'konsep', nama: 'Konsep dasar', tipe: 'konsep' },
  ...teknikPenjarian.map((x) => ({ ...x, tipe: 'teknik', grup: 'Teknik penjarian' })),
  ...polaIringan.map((x) => ({ ...x, tipe: 'pola', grup: 'Pola iringan' })),
  { id: 'kode', nama: 'Pola penjarian', tipe: 'kode', grup: 'Kode tangan dan jari' },
];
const Baris = ({ judul, children }) => (children ? <><h3>{judul}</h3>{children}</> : null);
const Daftar = ({ items, ol }) => { const L = ol ? 'ol' : 'ul'; return <L>{items.map((x) => <li key={x}>{x}</li>)}</L>; };

function Konsep() {
  return (
    <>
      <p>{konsepKWA.pengantar}</p><p>{konsepKWA.pembeda}</p>
      <h3>Teknik penjarian</h3><p>{konsepKWA.istilahTeknik}</p>
      <h3>Pola iringan</h3><p>{konsepKWA.istilahPola}</p>
    </>
  );
}
function Teknik({ t }) {
  return (
    <>
      <Baris judul="Arti istilah"><p>{t.istilah}</p></Baris>
      <Baris judul="Bagian jari yang menyentuh senar"><p>{t.bagianJari}</p></Baris>
      <Baris judul="Cara memainkan"><Daftar ol items={t.langkah} /></Baris>
      {t.catatan && <p className="note">{t.catatan}</p>}
      <h3>Ilustrasi</h3><DemoList items={t.demo} nama={t.nama} />
    </>
  );
}
function Pola({ t }) {
  return (
    <>
      <Baris judul="Arti istilah"><p>{t.istilah}</p></Baris>
      <Baris judul="Tangan yang dipakai"><p>{t.tangan}</p></Baris>
      <Baris judul="Cara memainkan"><Daftar items={t.cara} /></Baris>
      {t.teknikJari && <Baris judul="Teknik penjarian"><p>{t.teknikJari}</p></Baris>}
      {t.catatan && <p className="note">{t.catatan}</p>}
      <h3>Ilustrasi</h3><DemoList items={t.demo} nama={t.nama} />
    </>
  );
}

export function Technique() {
  const [i, setI] = useState(0), t = ITEMS[i];
  return (
    <div className="wrap">
      <h1>Teknik Memainkan Kacapi</h1><span className="chip">{DRAF}</span>
      <div className="side" style={{ marginTop: 20 }}>
        <nav aria-label="Materi">{ITEMS.map((x, k) => (
          <span key={x.id} style={{ display: 'contents' }}>
            {x.grup && x.grup !== ITEMS[k - 1]?.grup && <small className="gh">{x.grup}</small>}
            <button aria-current={k === i} onClick={() => setI(k)}>{x.nama}</button>
          </span>
        ))}</nav>
        <div className="card"><h2>{t.nama}</h2>
          {t.tipe === 'konsep' ? <Konsep /> : t.tipe === 'teknik' ? <Teknik t={t} /> : t.tipe === 'pola' ? <Pola t={t} /> : <Penjarian />}
          <div className="btns" style={{ justifyContent: 'space-between' }}>
            <button className="btn out" disabled={i === 0} onClick={() => setI(i - 1)}>Sebelumnya</button>
            {i < ITEMS.length - 1 ? <button className="btn" onClick={() => setI(i + 1)}>Selanjutnya</button> : <Link to="praktik" className="btn gold">Coba di Praktik</Link>}
          </div>
          <p className="muted" style={{ fontSize: 13, marginTop: 16 }}>{SUMBER_TEKNIK}</p>
        </div>
      </div>
    </div>
  );
}