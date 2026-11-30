import { useState } from 'react';
import { Link, usePath } from '../router.jsx';
import { useAuth } from '../auth.jsx';

export const Ic = ({ n, s = 24 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {{ book: <><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></>,
      music: <><path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" /></>,
      play: <><circle cx="12" cy="12" r="10" /><path d="M10 8l6 4-6 4z" /></>,
      eye: <><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></> }[n]}
  </svg>
);
export const Orn = () => <div className="orn" aria-hidden="true">{[0, 1, 2, 3, 4].map((i) => <svg key={i} width="14" height="14" viewBox="0 0 14 14"><path d="M7 0l7 7-7 7-7-7z" fill={i === 2 ? 'currentColor' : 'none'} stroke="currentColor" /></svg>)}</div>;

export function Navbar() {
  const p = usePath(), { user } = useAuth(), [open, setOpen] = useState(false), [dd, setDd] = useState(false);
  const A = ({ to, children }) => <Link to={to} aria-current={p === to ? 'page' : undefined} onClick={() => setOpen(false)}>{children}</Link>;
  return (
    <header className="nav"><div className="in">
      <Link to="" className="logo"><i />Virtual Kacapi 20</Link>
      <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>☰</button>
      <nav className={'links' + (open ? ' open' : '')} aria-label="Utama">
        <A to="">Beranda</A>
        <div className="dd" onMouseLeave={() => setDd(false)}>
          <button aria-expanded={dd} onClick={() => setDd(!dd)} onMouseEnter={() => setDd(true)}>Tentang Kacapi ▾</button>
          {dd && <div className="menu" onClick={() => { setDd(false); setOpen(false); }}><Link to="pengenalan">Pengenalan Instrumen Kacapi</Link><Link to="anatomi">Anatomi Kacapi</Link></div>}
        </div>
        <A to="teknik">Teknik</A><A to="praktik">Praktik</A><A to="tim">Profil Tim</A>
        <span style={{ flex: 1 }} />
        {user ? <A to="profil">Profil Akun ({user.username})</A> : <Link to="login" className="btn sm" onClick={() => setOpen(false)}>Masuk</Link>}
      </nav>
    </div></header>
  );
}
export const Footer = () => (
  <footer className="foot"><Orn /><p style={{ margin: '8px 0 4px' }}><b>Virtual Kacapi 20</b></p><p style={{ margin: 0 }}>Melestarikan budaya Sunda melalui teknologi.</p></footer>
);
export function Modal({ title, children, onClose }) {
  return <div className="modal" onClick={onClose}><div className="card" role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}><h3>{title}</h3>{children}</div></div>;
}
