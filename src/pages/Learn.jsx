import { useState } from 'react';
import AnatomyViewer from '../scene/AnatomyViewer.jsx';
import { anatomi, teknik, kodePenjarian as kp, DRAF } from '../content/materi.js';
import { Link } from '../router.jsx';
import { cacarakanData as cd } from '../data/cacarakan.js';
import { parseBarString } from '../core/notation.js';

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
const ROWN = { 'B.b': 'telunjuk tangan kiri', 'A.b': 'telunjuk tangan kanan' };
const Dots = ({ n }) => <>{Array.from({ length: n }, (_, d) => <u key={d}>•</u>)}</>;
const Sym = ({ t }) => <span className="ntn"><i><Dots n={t.dotsAbove} /></i>{t.number}<i className="bw"><Dots n={t.dotsBelow} /></i><small>{t.stringNumber ?? ''}</small></span>;
function Group({ g }) { // satu ketuk; garis di atas = dibagi sama; garis ganda = bobot berbeda (mis. 1/2 + 1/4 + 1/4)
  const mixed = new Set(g.map((t) => t.weight)).size > 1, min = Math.min(...g.map((t) => t.weight));
  if (g.length === 1) return <span className="ngr one"><Sym t={g[0]} /></span>;
  return <span className="ngr">{mixed ? <>{g.filter((t) => t.weight > min).map((t, i) => <Sym key={i} t={t} />)}<span className="nsub">{g.filter((t) => t.weight === min).map((t, i) => <Sym key={i} t={t} />)}</span></> : g.map((t, i) => <Sym key={i} t={t} />)}</span>;
}
const Bar = ({ str }) => <div className="nts">{parseBarString(str).map((g, i) => <Group key={i} g={g} />)}</div>;
function Cacarakan() {
  const [k, setK] = useState(0), p = cd.daftar[k];
  return (
    <>
      <span className="chip">Transkripsi dari diktat, belum divalidasi</span>
      <div className="parts" role="group" aria-label="Pilih cacarakan">{cd.daftar.map((x, i) => <button key={x.id} aria-pressed={k === i} onClick={() => setK(i)}>{i + 1}</button>)}</div>
      <p>Angka besar dengan titik = notasi. Angka kecil di bawahnya = nomor senar (tanpa titik 6–10, satu titik atas 11–15, dua titik atas 16–20, titik bawah 1–5). Garis di atas angka = satu ketuk dibagi sama; garis ganda = pembagian 1/2 + 1/4 + 1/4. Tempo dan teknik petikan belum ditetapkan.</p>
      {p.catatan && <p className="note">{p.catatan}</p>}
      <h3>{p.judul}</h3>
      {p.sistem.map((sys, si) => (
        <div className="ntg" key={si}>
          {['B.b', 'A.b'].map((row) => (
            <div className="ntr" key={row}>
              <span className="ntl"><b>{row}</b><small>{ROWN[row]}</small></span>
              <div className="ntb">{si === 0 && p.anakrusis && <div className="nts pick"><Group g={parseBarString(p.anakrusis[row])[0]} /></div>}{sys[row].map((str, i) => <Bar key={i} str={str} />)}</div>
            </div>))}
        </div>))}
    </>
  );
}
const Fld = ({ v }) => (v ? <p>{v}</p> : <p className="empty">Belum diisi. Sumber: bahan ajar atau dosen.</p>);

export function Technique() {
  const items = [{ nama: 'Pola penjarian', k: true }, { nama: 'Notasi Cacarakan', n: true }, ...teknik], [i, setI] = useState(0), t = items[i];
  return (
    <div className="wrap">
      <h1>Teknik Memainkan Kacapi</h1><span className="chip">{DRAF}</span>
      <div className="side" style={{ marginTop: 20 }}>
        <nav aria-label="Materi">{items.map((x, k) => <button key={x.nama} aria-current={k === i} onClick={() => setI(k)}>{x.nama}</button>)}</nav>
        <div className="card"><h2>{t.nama}</h2>
          {t.k ? <Penjarian /> : t.n ? <Cacarakan /> : <>
            <h3>Deskripsi</h3><Fld v={t.deskripsi} /><h3>Posisi jari</h3><Fld v={t.posisiJari} />
            <h3>Gambar atau video demonstrasi</h3>
            {t.media ? <video src={t.media} controls style={{ maxWidth: '100%', borderRadius: 12 }} /> : t.ilustrasi ? <img src={t.ilustrasi} alt={t.nama} style={{ maxWidth: '100%' }} /> : <div className="slot">Aset belum tersedia</div>}
          </>}
          <div className="btns" style={{ justifyContent: 'space-between' }}>
            <button className="btn out" disabled={i === 0} onClick={() => setI(i - 1)}>Sebelumnya</button>
            {i < items.length - 1 ? <button className="btn" onClick={() => setI(i + 1)}>Selanjutnya</button> : <Link to="praktik" className="btn gold">Coba di Praktik</Link>}
          </div>
        </div>
      </div>
    </div>
  );
}
