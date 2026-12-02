// Autentikasi MOCK di localStorage (kata sandi tidak dienkripsi). Bukan pengaman produksi; ganti dengan backend.
import { createContext, useContext, useState } from 'react';
const Ctx = createContext(), K = 'vk20.users', S = 'vk20.session';
const rd = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
export const useAuth = () => useContext(Ctx);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => rd(K, []).find((u) => u.email === rd(S, null)) || null);
  const [toast, setToast] = useState(null);
  const api = {
    user,
    notify(msg, type = 'ok') { setToast({ msg, type }); setTimeout(() => setToast(null), 3200); },
    register(u) {
      const us = rd(K, []), email = u.email.toLowerCase();
      if (us.some((x) => x.email === email)) return 'Email sudah terdaftar.';
      if (us.some((x) => x.username.toLowerCase() === u.username.toLowerCase())) return 'Username sudah dipakai.';
      localStorage.setItem(K, JSON.stringify([...us, { ...u, email }])); return null;
    },
    login(email, pw) {
      const u = rd(K, []).find((x) => x.email === email.toLowerCase() && x.password === pw);
      if (!u) return 'Email atau password salah.';
      localStorage.setItem(S, JSON.stringify(u.email)); setUser(u); return null;
    },
    logout() { localStorage.removeItem(S); setUser(null); },
    history: () => (user ? rd('vk20.h.' + user.email, []) : []),
    saveResult(r) { if (user) localStorage.setItem('vk20.h.' + user.email, JSON.stringify([{ t: Date.now(), ...r }, ...api.history()].slice(0, 20))); },
    clearHistory() { if (user) localStorage.removeItem('vk20.h.' + user.email); },
  };
  return <Ctx.Provider value={api}>{children}{toast && <div className={'toast ' + (toast.type === 'err' ? 'err' : '')} role="status">{toast.msg}</div>}</Ctx.Provider>;
}
