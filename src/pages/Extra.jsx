import { useState } from 'react';
import { team } from '../data/team.js';
import { useAuth } from '../auth.jsx';
import { Modal } from '../components/Layout.jsx';
import TeamModal from '../components/TeamModal.jsx';
import { go, Link } from '../router.jsx';

export function Team() {
  const [id, setId] = useState(null);
  const m = team.find((x) => x.id === id);
  return (
    <div className="wrap">
      <h1>Tim JosJis 3 Multimedia I</h1>
      <p className="muted" style={{ maxWidth: '62ch' }}>Virtual Kacapi 20 dikembangkan untuk mengenalkan dan melestarikan kacapi Sunda melalui pembelajaran digital interaktif. Pilih anggota untuk melihat profilnya.

      </p>
      <div className="grid g3">{team.map((t) => (
        <button type="button" className="card tm" key={t.id} onClick={() => setId(t.id)} aria-haspopup="dialog" style={{ textAlign: 'center' }}>
          {t.foto ? <img src={t.foto} alt="" style={{ width: 84, height: 84, borderRadius: '50%', objectFit: 'cover' }} /> : <span className="avatar" style={{ margin: '0 auto 12px' }}>{t.nama[0]}</span>}
          <span className="tn">{t.nama}</span><span className="chip">{t.peran}</span><span className="muted" style={{ marginTop: 10 }}>{t.deskripsi}</span>
        </button>))}</div>
      <h2 style={{ marginTop: 40 }}>Tentang Kami</h2>
      <p style={{ maxWidth: '68ch' }}>Proyek ini menyediakan materi pengenalan, organologi, teknik, dan simulasi latihan kacapi senar dengan suara dari rekaman senar kacapi asli.</p>
      {m && <TeamModal m={m} onClose={() => setId(null)} />}
    </div>
  );
}

export function Profile() {
  const a = useAuth(), u = a.user, [ask, setAsk] = useState(false), [, bump] = useState(0), h = a.history();
  if (!u) return null;
  const mod = { tantangan: 'Random Challenge', urutan: 'Random Sequence' };
  return (
    <div className="wrap" style={{ maxWidth: 860 }}>
      <div className="card" style={{ display: 'flex', gap: 20, alignItems: 'center', flexWrap: 'wrap' }}>
        <div className="avatar">{u.name[0].toUpperCase()}</div>
        <div style={{ flex: 1 }}><h2 style={{ margin: 0 }}>{u.name}</h2><div className="muted">@{u.username} · {u.email}</div></div>
        <button className="btn out" onClick={() => setAsk(true)}>Keluar</button>
      </div>
      <h2 style={{ marginTop: 32 }}>Riwayat latihan</h2>
      {h.length ? <div className="card"><table style={{ width: '100%' }}><thead><tr><th>Tanggal</th><th>Mode</th><th>Level</th><th>Benar</th><th>Skor</th></tr></thead><tbody>
        {h.map((x) => <tr key={x.t}><td style={{ font: 'inherit', color: 'inherit' }}>{new Date(x.t).toLocaleDateString('id-ID')}</td><td>{mod[x.mode]}</td><td>{x.level}</td><td>{x.benar}/{x.total}</td><td>{x.skor}</td></tr>)}</tbody></table></div>
        : <div className="slot">Belum ada riwayat. <Link to="praktik">Mulai latihan</Link></div>}
      <h2 style={{ marginTop: 32 }}>Pengaturan akun</h2>
      <button className="btn out sm" disabled={!h.length} onClick={async () => { const r = await a.clearHistory(); bump((n) => n + 1); r ? a.notify(r, 'err') : a.notify('Riwayat dihapus.'); }}>Hapus riwayat latihan</button>
      {ask && <Modal title="Keluar dari akun?" onClose={() => setAsk(false)}><p>Anda perlu masuk lagi untuk membuka Teknik dan Praktik.</p>
        <div className="btns"><button className="btn out" onClick={() => setAsk(false)}>Batal</button><button className="btn" onClick={async () => { go(''); await a.logout(); a.notify('Anda telah keluar.'); }}>Keluar</button></div></Modal>}
    </div>
  );
}
