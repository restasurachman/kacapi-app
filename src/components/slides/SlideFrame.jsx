// SlideFrame: pembungkus visual slide (foto latar, bingkai foto, ornamen, label, nomor).
// Isi slide (judul, teks, kartu) tetap dirender oleh templates.jsx. Data foto dibaca dari introMedia.js.
import { photoUrl, IS_DEV } from './photo.js';

const p2 = (n) => String(n).padStart(2, '0');
// Foto dianggap tersedia bila file ada; saat mode dev, slot kosong tetap tampil sebagai penanda.
const usable = (it) => Boolean(it && it.file && (photoUrl(it.file) || IS_DEV));

function Photo({ p, i }) {
  const url = photoUrl(p.file);
  return (
    <figure className="ph" style={{ '--i': i }}>
      {url
        ? <img src={url} alt={p.alt || p.caption || 'Foto kacapi Sunda'} loading="lazy" decoding="async" style={{ objectPosition: p.pos || '50% 50%' }} onError={(e) => { e.currentTarget.closest('figure').style.display = 'none'; }} />
        : <div className="ph-empty"><b>Foto belum ada</b><span>src/assets/pengenalan/{p.file}</span></div>}
      {p.caption && <figcaption>{p.caption}</figcaption>}
    </figure>
  );
}

export default function SlideFrame({ slide, index = 0, total = 0, children }) {
  const bgUrl = slide.bg && photoUrl(slide.bg.file);
  const photos = (slide.photos || []).filter(usable).slice(0, 3);
  const cls = ['sl-fr', slide.layout && 'L-' + slide.layout, bgUrl && 'has-bg', photos.length > 0 && 'has-photos'].filter(Boolean).join(' ');
  return (
    <div className={cls}>
      {bgUrl && <div className="sl-bg" aria-hidden="true"><i style={{ backgroundImage: `url("${bgUrl}")`, backgroundPosition: slide.bg.pos || '50% 50%' }} /></div>}
      <div className="sl-orn" aria-hidden="true" />
      {total > 0 && <span className="sl-ghost" aria-hidden="true">{p2(index + 1)}</span>}
      <div className="sl-in">{children}</div>
      {photos.length > 0 && <div className="sl-ph" data-n={photos.length}>{photos.map((p, i) => <Photo key={p.file + i} p={p} i={i} />)}</div>}
      <div className="sl-chrome" aria-hidden="true"><span>Virtual Kacapi 20 · Pengenalan</span>{total > 0 && <span>{p2(index + 1)} / {p2(total)}</span>}</div>
    </div>
  );
}
