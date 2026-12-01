// Autentikasi: Supabase Auth bila VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY diisi (lihat docs/login-supabase.md);
// bila kosong, memakai cadangan lokal (hanya untuk pengembangan, data tersimpan di browser ini saja).
import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { createRemote, createLocal } from './core/authApi.js';

const Ctx = createContext();
const env = import.meta.env || {};
const backend = env.VITE_SUPABASE_URL && env.VITE_SUPABASE_ANON_KEY
  ? createRemote({ url: env.VITE_SUPABASE_URL, key: env.VITE_SUPABASE_ANON_KEY, origin: location.origin })
  : createLocal();

// Tautan dari email (konfirmasi/pemulihan) mendarat di URL#access_token=...; ambil sebelum router membaca hash.
let boot = null;
try { boot = backend.acceptHash?.(location.hash) || null; } catch { boot = null; }
if (boot) history.replaceState(null, '', location.pathname + location.search + '#/' + (boot.type === 'recovery' && !boot.error ? 'reset' : ''));

export const useAuth = () => useContext(Ctx);
const msg = (e) => e?.message || 'Terjadi kesalahan. Coba lagi.';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null), [ready, setReady] = useState(false), [hist, setHist] = useState([]), [toast, setToast] = useState(null);
  const notify = useCallback((m, type = 'ok') => { setToast({ msg: m, type }); setTimeout(() => setToast(null), 3200); }, []);
  const loadHist = useCallback(() => backend.history().then(setHist).catch(() => setHist([])), []);

  useEffect(() => {
    let live = true;
    backend.restore().then((u) => { if (!live) return; setUser(u); if (u) loadHist(); }).catch(() => {}).finally(() => live && setReady(true));
    if (boot?.error) notify(boot.error, 'err');
    else if (boot?.type === 'recovery') notify('Silakan buat password baru.');
    else if (boot?.type) notify('Email terkonfirmasi. Selamat datang!');
    return () => { live = false; };
  }, [loadHist, notify]);

  // Semua aksi mengembalikan teks galat (atau null bila berhasil), seperti versi sebelumnya.
  const api = {
    user, ready, notify, remote: !!backend.remote,
    async register(u) {
      try { const r = await backend.register({ ...u, email: u.email.toLowerCase() }); if (r.user) { setUser(r.user); loadHist(); } return { error: null, confirm: r.confirm }; }
      catch (e) { return { error: msg(e), confirm: false }; }
    },
    async login(email, pw, remember = true) {
      try { const u = await backend.login(email, pw, remember); setUser(u); loadHist(); return null; } catch (e) { return msg(e); }
    },
    async logout() { await backend.logout(); setUser(null); setHist([]); },
    async recover(email) { try { await backend.recover(email); return null; } catch (e) { return msg(e); } },
    async updatePassword(pw) { try { await backend.updatePassword(pw); return null; } catch (e) { return msg(e); } },
    history: () => hist,
    async saveResult(r) {
      if (!user) return;
      setHist((h) => [{ t: Date.now(), ...r }, ...h].slice(0, 20));
      try { await backend.save(r); } catch (e) { notify('Hasil belum tersimpan: ' + msg(e), 'err'); }
    },
    async clearHistory() { try { await backend.clearHistory(); setHist([]); return null; } catch (e) { return msg(e); } },
  };
  return <Ctx.Provider value={api}>{children}{toast && <div className={'toast ' + (toast.type === 'err' ? 'err' : '')} role="status">{toast.msg}</div>}</Ctx.Provider>;
}
