import { useState } from 'react';
import { Link, go } from '../router.jsx';
import { useAuth } from '../auth.jsx';
import { Orn } from '../components/Layout.jsx';

const Field = ({ label, type = 'text', v, set, err, pw }) => {
  const [show, setShow] = useState(false), id = 'f-' + label.replace(/\s/g, '');
  return (
    <div className={'field' + (err ? ' bad' : '')}>
      <label htmlFor={id}>{label}</label>
      <div className="ip"><input id={id} type={pw && !show ? 'password' : type} value={v} onChange={(e) => set(e.target.value)} aria-invalid={!!err} />
        {pw && <button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Sembunyikan password' : 'Tampilkan password'}>{show ? 'Sembunyikan' : 'Lihat'}</button>}</div>
      {err && <div className="err" role="alert">{err}</div>}
    </div>
  );
};
const Split = ({ children }) => (
  <div className="auth">
    <div className="l"><Link to="" className="logo"><i />Virtual Kacapi 20</Link><h1>Discover the Art of Kacapi</h1>
      <p>Pelajari dan praktikkan kacapi 20 senar secara digital, dari mengenal bagian instrumen sampai berlatih memetik.</p><Orn /></div>
    <div className="r">{children}</div>
  </div>
);
const mail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Login() {
  const a = useAuth(), [f, setF] = useState({ email: '', pw: '' }), [e, setE] = useState({}), [busy, setBusy] = useState(false);
  const submit = (ev) => {
    ev.preventDefault(); const n = {};
    if (!mail.test(f.email)) n.email = 'Masukkan email yang valid.'; if (!f.pw) n.pw = 'Password wajib diisi.';
    setE(n); if (Object.keys(n).length) return;
    setBusy(true); setTimeout(() => { const r = a.login(f.email, f.pw); setBusy(false); if (r) setE({ form: r }); else { a.notify('Berhasil masuk.'); go(''); } }, 400);
  };
  return (
    <Split><form onSubmit={submit} noValidate>
      <h2>Selamat Datang</h2><p className="muted">Silakan masuk untuk melanjutkan perjalanan belajar Anda.</p>
      {e.form && <div className="err" role="alert" style={{ marginBottom: 12 }}>{e.form}</div>}
      <Field label="Email" type="email" v={f.email} set={(v) => setF({ ...f, email: v })} err={e.email} />
      <Field label="Password" pw v={f.pw} set={(v) => setF({ ...f, pw: v })} err={e.pw} />
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <label><input type="checkbox" /> Ingat saya</label><a href="#/login" onClick={(ev) => { ev.preventDefault(); a.notify('Pemulihan password butuh backend.', 'err'); }}>Lupa password?</a></div>
      <button className="btn" style={{ width: '100%' }} disabled={busy}>{busy ? 'Memproses…' : 'Masuk'}</button>
      <p style={{ marginTop: 16 }}>Belum punya akun? <Link to="daftar">Daftar</Link></p>
    </form></Split>
  );
}

export function Register() {
  const a = useAuth(), [f, setF] = useState({ name: '', username: '', email: '', pw: '', pw2: '' }), [e, setE] = useState({});
  const set = (k) => (v) => setF({ ...f, [k]: v });
  const submit = (ev) => {
    ev.preventDefault(); const n = {};
    [['name', 'Nama lengkap'], ['username', 'Username'], ['email', 'Email'], ['pw', 'Password'], ['pw2', 'Konfirmasi password']].forEach(([k, l]) => { if (!f[k].trim()) n[k] = `${l} wajib diisi.`; });
    if (!n.email && !mail.test(f.email)) n.email = 'Format email belum benar.';
    if (!n.pw && f.pw.length < 6) n.pw = 'Password minimal 6 karakter.';
    if (!n.pw2 && f.pw !== f.pw2) n.pw2 = 'Konfirmasi password tidak sama.';
    setE(n); if (Object.keys(n).length) return;
    const r = a.register({ name: f.name.trim(), username: f.username.trim(), email: f.email.trim(), password: f.pw });
    if (r) return setE({ form: r });
    a.notify('Akun berhasil dibuat. Silakan masuk.'); go('login');
  };
  return (
    <Split><form onSubmit={submit} noValidate>
      <h2>Buat Akun</h2><p className="muted">Pendaftaran terbuka untuk semua pengguna.</p>
      {e.form && <div className="err" role="alert" style={{ marginBottom: 12 }}>{e.form}</div>}
      <Field label="Nama lengkap" v={f.name} set={set('name')} err={e.name} /><Field label="Username" v={f.username} set={set('username')} err={e.username} />
      <Field label="Email" type="email" v={f.email} set={set('email')} err={e.email} /><Field label="Password" pw v={f.pw} set={set('pw')} err={e.pw} />
      <Field label="Konfirmasi password" pw v={f.pw2} set={set('pw2')} err={e.pw2} />
      <button className="btn" style={{ width: '100%' }}>Buat Akun</button>
      <p style={{ marginTop: 16 }}>Sudah punya akun? <Link to="login">Kembali ke Login</Link></p>
    </form></Split>
  );
}
