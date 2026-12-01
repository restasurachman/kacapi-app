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
// Peringatan bila Supabase belum dikonfigurasi: akun hanya tersimpan di browser ini.
const LocalNote = () => {
  const { remote } = useAuth();
  return remote ? null : (
    <div role="note" style={{ background: '#fff4d6', color: '#5c4400', border: '1px solid #e8c766', borderRadius: 8, padding: '8px 12px', marginBottom: 12, fontSize: 14 }}>
      Mode lokal: akun dan riwayat hanya tersimpan di browser ini dan tidak ikut ke perangkat lain. Hubungkan Supabase agar data tersimpan di server (docs/login-supabase.md).
    </div>
  );
};
const mail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Login() {
  const a = useAuth(), [f, setF] = useState({ email: '', pw: '', remember: true }), [e, setE] = useState({}), [busy, setBusy] = useState(false);
  const submit = async (ev) => {
    ev.preventDefault(); const n = {};
    if (!mail.test(f.email.trim())) n.email = 'Masukkan email yang valid.'; if (!f.pw) n.pw = 'Password wajib diisi.';
    setE(n); if (Object.keys(n).length) return;
    setBusy(true); const r = await a.login(f.email.trim(), f.pw, f.remember); setBusy(false);
    if (r) setE({ form: r }); else { a.notify('Berhasil masuk.'); go(''); }
  };
  const forgot = async (ev) => {
    ev.preventDefault();
    if (!mail.test(f.email.trim())) return setE({ email: 'Isi email Anda dulu, lalu klik "Lupa password?".' });
    setBusy(true); const r = await a.recover(f.email.trim()); setBusy(false);
    if (r) setE({ form: r }); else { setE({}); a.notify('Jika email terdaftar, tautan pemulihan sudah dikirim.'); }
  };
  return (
    <Split><form onSubmit={submit} noValidate>
      <h2>Selamat Datang</h2><p className="muted">Silakan masuk untuk melanjutkan perjalanan belajar Anda.</p><LocalNote />
      {e.form && <div className="err" role="alert" style={{ marginBottom: 12 }}>{e.form}</div>}
      <Field label="Email" type="email" v={f.email} set={(v) => setF({ ...f, email: v })} err={e.email} />
      <Field label="Password" pw v={f.pw} set={(v) => setF({ ...f, pw: v })} err={e.pw} />
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <label><input type="checkbox" checked={f.remember} onChange={(ev) => setF({ ...f, remember: ev.target.checked })} /> Ingat saya</label><a href="#/login" onClick={forgot}>Lupa password?</a></div>
      <button className="btn" style={{ width: '100%' }} disabled={busy}>{busy ? 'Memproses…' : 'Masuk'}</button>
      <p style={{ marginTop: 16 }}>Belum punya akun? <Link to="daftar">Daftar</Link></p>
    </form></Split>
  );
}

export function Register() {
  const a = useAuth(), [f, setF] = useState({ name: '', username: '', email: '', pw: '', pw2: '' }), [e, setE] = useState({}), [busy, setBusy] = useState(false);
  const set = (k) => (v) => setF({ ...f, [k]: v });
  const submit = async (ev) => {
    ev.preventDefault(); const n = {};
    [['name', 'Nama lengkap'], ['username', 'Username'], ['email', 'Email'], ['pw', 'Password'], ['pw2', 'Konfirmasi password']].forEach(([k, l]) => { if (!f[k].trim()) n[k] = `${l} wajib diisi.`; });
    if (!n.username && !/^[A-Za-z0-9_.]{3,20}$/.test(f.username.trim())) n.username = 'Username 3-20 karakter: huruf, angka, titik, atau garis bawah.';
    if (!n.email && !mail.test(f.email.trim())) n.email = 'Format email belum benar.';
    if (!n.pw && f.pw.length < 8) n.pw = 'Password minimal 8 karakter.';
    if (!n.pw2 && f.pw !== f.pw2) n.pw2 = 'Konfirmasi password tidak sama.';
    setE(n); if (Object.keys(n).length) return;
    setBusy(true); const r = await a.register({ name: f.name.trim(), username: f.username.trim(), email: f.email.trim(), password: f.pw }); setBusy(false);
    if (r.error) return setE({ form: r.error });
    if (r.confirm) { a.notify('Akun dibuat. Cek email Anda untuk konfirmasi, lalu masuk.'); go('login'); }
    else if (a.remote) { a.notify('Akun berhasil dibuat.'); go(''); }
    else { a.notify('Akun berhasil dibuat. Silakan masuk.'); go('login'); }
  };
  return (
    <Split><form onSubmit={submit} noValidate>
      <h2>Buat Akun</h2><p className="muted">Pendaftaran terbuka untuk semua pengguna.</p><LocalNote />
      {e.form && <div className="err" role="alert" style={{ marginBottom: 12 }}>{e.form}</div>}
      <Field label="Nama lengkap" v={f.name} set={set('name')} err={e.name} /><Field label="Username" v={f.username} set={set('username')} err={e.username} />
      <Field label="Email" type="email" v={f.email} set={set('email')} err={e.email} /><Field label="Password" pw v={f.pw} set={set('pw')} err={e.pw} />
      <Field label="Konfirmasi password" pw v={f.pw2} set={set('pw2')} err={e.pw2} />
      <button className="btn" style={{ width: '100%' }} disabled={busy}>{busy ? 'Memproses…' : 'Buat Akun'}</button>
      <p style={{ marginTop: 16 }}>Sudah punya akun? <Link to="login">Kembali ke Login</Link></p>
    </form></Split>
  );
}

// Halaman tujuan tautan "Lupa password" dari email.
export function Reset() {
  const a = useAuth(), [f, setF] = useState({ pw: '', pw2: '' }), [e, setE] = useState({}), [busy, setBusy] = useState(false);
  if (!a.ready) return null;
  if (!a.user) return <Split><div><h2>Tautan tidak berlaku</h2><p className="muted">Tautan pemulihan sudah kedaluwarsa atau sudah dipakai.</p><p><Link to="login">Kembali ke Login</Link></p></div></Split>;
  const submit = async (ev) => {
    ev.preventDefault(); const n = {};
    if (f.pw.length < 8) n.pw = 'Password minimal 8 karakter.'; if (f.pw !== f.pw2) n.pw2 = 'Konfirmasi password tidak sama.';
    setE(n); if (Object.keys(n).length) return;
    setBusy(true); const r = await a.updatePassword(f.pw); setBusy(false);
    if (r) return setE({ form: r }); a.notify('Password berhasil diubah.'); go('');
  };
  return (
    <Split><form onSubmit={submit} noValidate>
      <h2>Buat Password Baru</h2><p className="muted">Masukkan password baru untuk {a.user.email}.</p>
      {e.form && <div className="err" role="alert" style={{ marginBottom: 12 }}>{e.form}</div>}
      <Field label="Password baru" pw v={f.pw} set={(v) => setF({ ...f, pw: v })} err={e.pw} />
      <Field label="Konfirmasi password" pw v={f.pw2} set={(v) => setF({ ...f, pw2: v })} err={e.pw2} />
      <button className="btn" style={{ width: '100%' }} disabled={busy}>{busy ? 'Memproses…' : 'Simpan Password'}</button>
    </form></Split>
  );
}