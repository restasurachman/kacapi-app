import { useEffect, useRef, useState } from 'react';

export default function TeamModal({ m, onClose }) {
  const [closing, setClosing] = useState(false), box = useRef(), xBtn = useRef();
  const close = () => { if (!closing) { setClosing(true); setTimeout(onClose, 220); } };

  useEffect(() => { // kunci scroll latar, fokus ke tombol tutup, kembalikan fokus ke kartu saat ditutup
    const prev = document.activeElement, b = document.body, o = b.style.overflow, pr = b.style.paddingRight;
    const sw = innerWidth - document.documentElement.clientWidth;
    b.style.overflow = 'hidden'; if (sw > 0) b.style.paddingRight = sw + 'px';
    xBtn.current?.focus();
    return () => { b.style.overflow = o; b.style.paddingRight = pr; prev?.focus?.(); };
  }, []);

  useEffect(() => { // Escape + jebakan fokus Tab
    const k = (e) => {
      if (e.key === 'Escape') return close();
      if (e.key !== 'Tab') return;
      const f = [...box.current.querySelectorAll('a[href],button')], a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    };
    addEventListener('keydown', k); return () => removeEventListener('keydown', k);
  });

  return (
    <div className={'tmo' + (closing ? ' out' : '')} onClick={(e) => e.target === e.currentTarget && close()}>
      <div className="tmd" ref={box} role="dialog" aria-modal="true" aria-labelledby="tm-nama">
        <button className="tmx" ref={xBtn} onClick={close} aria-label="Tutup profil">✕</button>
        <div className="tmp">{m.foto ? <img src={m.foto} alt={`Foto ${m.nama}`} /> : <span aria-hidden="true">{m.nama[0]}</span>}</div>
        <div className="tmi">
          <span className="tmb">{m.peran}</span>
          <h2 id="tm-nama">{m.nama}</h2>
          <div className="tmf">{m.bidang}</div>
          <p>{m.profil}</p>
          <h3>Latar belakang</h3><p>{m.latarBelakang}</p>
          <h3>Kontribusi</h3><ul>{m.kontribusi.map((k) => <li key={k}>{k}</li>)}</ul>
          {m.sosial.length > 0 && <><h3>Tautan</h3><div className="tms">{m.sosial.map((s) => <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a>)}</div></>}
        </div>
      </div>
    </div>
  );
}
