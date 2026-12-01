// Penampil notasi Cacarakan. Tidak dipasang di halaman mana pun saat ini (tab Notasi dihapus dari halaman Teknik);
// dipertahankan di sini untuk dipakai lagi ketika bagian Notasi dibuat terpisah.
import { useState } from 'react';
import { cacarakanData as cd } from '../data/cacarakan.js';
import { parseBarString } from '../core/notation.js';

const ROWN = { 'B.b': 'telunjuk tangan kiri', 'A.b': 'telunjuk tangan kanan' };
const Dots = ({ n }) => <>{Array.from({ length: n }, (_, d) => <u key={d}>•</u>)}</>;
const Sym = ({ t }) => <span className="ntn"><i><Dots n={t.dotsAbove} /></i>{t.number}<i className="bw"><Dots n={t.dotsBelow} /></i><small>{t.stringNumber ?? ''}</small></span>;
function Group({ g }) { // satu ketuk; garis di atas = dibagi sama; garis ganda = bobot berbeda (mis. 1/2 + 1/4 + 1/4)
  const mixed = new Set(g.map((t) => t.weight)).size > 1, min = Math.min(...g.map((t) => t.weight));
  if (g.length === 1) return <span className="ngr one"><Sym t={g[0]} /></span>;
  return <span className="ngr">{mixed ? <>{g.filter((t) => t.weight > min).map((t, i) => <Sym key={i} t={t} />)}<span className="nsub">{g.filter((t) => t.weight === min).map((t, i) => <Sym key={i} t={t} />)}</span></> : g.map((t, i) => <Sym key={i} t={t} />)}</span>;
}
const Bar = ({ str }) => <div className="nts">{parseBarString(str).map((g, i) => <Group key={i} g={g} />)}</div>;
export default function CacarakanViewer() {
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
