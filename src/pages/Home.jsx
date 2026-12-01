import { Link } from '../router.jsx';
import { Ic, Orn } from '../components/Layout.jsx';

const menu = [['book', 'Pengenalan', 'Kenali sejarah, karakter, dan organologi Kacapi.', 'pengenalan', 'Pelajari'],
  ['music', 'Teknik', 'Teknik dasar memetik dan pola penjarian.', 'teknik', 'Pelajari'],
  ['play', 'Praktik', 'Visualisasi Materi Permainan Kacapi.', 'praktik', 'Mulai Praktik']];

const SKETCHFAB_URL = 'https://sketchfab.com/models/b6b72ad4f58d445c923733763ac9190a/embed?autostart=1&autospin=0.15&preload=1&dnt=1';

export default function Home() {
  return (
    <>
      <section className="hero"><div className="wrap">
        <div><h1>Wilujeng Sumping di Virtual Kacapi 20</h1>
          <p className="muted" style={{ fontSize: 18, maxWidth: '52ch' }}>Virtual Kacapi 20 merupakan media eksplorasi digital untuk mengenal instrumen petik tradisional Sunda. Pelajari dan praktikkan instrumen tradisional Sunda secara digital melalui pengalaman pembelajaran yang interaktif.</p>
          <div className="btns"><Link to="teknik" className="btn gold">Mulai Belajar</Link><Link to="pengenalan" className="btn out">Kenali Kacapi</Link></div></div>
        <div>
          <div className="view h">
            <iframe
              title="Model 3D Kacapi"
              src={SKETCHFAB_URL}
              loading="lazy"
              allow="autoplay; fullscreen; xr-spatial-tracking"
              allowFullScreen
              style={{ width: '100%', height: '100%', border: 0, display: 'block', borderRadius: 'inherit' }}
            />
          </div>
          <p className="muted" style={{ fontSize: 12, margin: '6px 0 0', textAlign: 'right' }}>
            Model 3D: <a href="https://sketchfab.com/3d-models/kacapi-fbx-obj-b6b72ad4f58d445c923733763ac9190a" target="_blank" rel="noopener noreferrer">Kacapi</a>{' '}
            oleh <a href="https://sketchfab.com/bon1991" target="_blank" rel="noopener noreferrer">bon1991</a> di Sketchfab
          </p>
        </div>
      </div></section>
      <section className="wrap"><h2>Menu</h2>
        <div className="grid g3">{menu.map(([i, t, d, to, b]) => <div className="card" key={t}><div className="ic"><Ic n={i} /></div><h3>{t}</h3><p className="muted">{d}</p><Link to={to} className="btn sm">{b}</Link></div>)}</div></section>
      <section className="wrap" style={{ textAlign: 'center' }}><Orn /><h2 style={{ marginTop: 12 }}>Tim Multimedia</h2><p className="muted">Kenali orang-orang di balik tim 3 Mata Kuliah Multimedia I.</p><Link to="tim" className="btn out">Lihat Tim</Link></section>
    </>
  );
}