// Lapisan autentikasi tanpa React, agar bisa diuji di Node.
// createRemote: Supabase Auth + tabel `results` lewat REST (tanpa dependensi tambahan).
// createLocal : cadangan untuk pengembangan tanpa backend (data hanya di browser ini).

export class AuthError extends Error {
  constructor(message, code, network = false) { super(message); this.code = code; this.network = network; }
}

const RATE = 'Terlalu banyak percobaan. Coba lagi beberapa menit lagi.';
const EXPIRED = 'Sesi berakhir. Silakan masuk lagi.';
const MAP = {
  invalid_credentials: 'Email atau password salah.',
  email_not_confirmed: 'Email belum dikonfirmasi. Periksa kotak masuk Anda.',
  user_already_exists: 'Email sudah terdaftar.',
  email_exists: 'Email sudah terdaftar.',
  weak_password: 'Password terlalu lemah. Gunakan minimal 8 karakter.',
  same_password: 'Password baru harus berbeda dari yang lama.',
  over_request_rate_limit: RATE,
  over_email_send_rate_limit: RATE,
  validation_failed: 'Format email belum benar.',
  email_address_invalid: 'Format email belum benar.',
  signup_disabled: 'Pendaftaran sedang ditutup.',
  session_not_found: EXPIRED, bad_jwt: EXPIRED, refresh_token_not_found: EXPIRED, refresh_token_already_used: EXPIRED,
};
export function translate(d, status) {
  const code = d?.error_code || d?.code;
  if (typeof code === 'string' && MAP[code]) return MAP[code];
  const m = String(d?.msg || d?.message || d?.error_description || '');
  if (/database error saving new user/i.test(m)) return 'Username sudah dipakai.'; // gagal dari indeks unik profiles.username
  if (/already registered/i.test(m)) return 'Email sudah terdaftar.';
  if (/invalid login/i.test(m)) return MAP.invalid_credentials;
  if (status === 429) return RATE;
  if (status === 401 || status === 403) return EXPIRED;
  // Galat tak dikenal: sertakan kode dan pesan server agar penyebabnya bisa dilacak.
  return `Terjadi kesalahan pada server (${[status, typeof code === 'string' && code].filter(Boolean).join(': ')}).${m ? ' ' + m.slice(0, 140) : ''}`;
}

const SK = 'vk20.sess';
const jparse = (s) => { try { return JSON.parse(s); } catch { return null; } };
const toUser = (u) => u && { id: u.id, email: u.email, name: u.user_metadata?.name || u.email.split('@')[0], username: u.user_metadata?.username || u.email.split('@')[0] };

export function createRemote({ url, key, fetch: f = globalThis.fetch?.bind(globalThis), local = globalThis.localStorage, session = globalThis.sessionStorage, origin = '' }) {
  const base = url.replace(/\/+$/, '');
  // Kunci baru (sb_publishable_...) bukan JWT: kirim lewat header apikey saja; Authorization hanya berisi token pengguna.
  const req = async (path, { method = 'GET', body, token, headers } = {}) => {
    let res;
    try {
      res = await f(base + path, { method, headers: { apikey: key, 'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}), ...headers }, body: body ? JSON.stringify(body) : undefined });
    } catch { throw new AuthError('Tidak dapat terhubung ke server. Periksa koneksi internet Anda.', 'network', true); }
    const txt = await res.text(), data = txt ? jparse(txt) : null;
    if (!res.ok) throw new AuthError(translate(data, res.status), data?.error_code || data?.code);
    return data;
  };

  // Sesi disimpan di localStorage ("ingat saya") atau sessionStorage (hilang saat tab ditutup).
  const read = () => { for (const [st, where] of [[local, 'local'], [session, 'session']]) { const s = jparse(st?.getItem(SK)); if (s) return { ...s, where }; } return null; };
  const clear = () => { local?.removeItem(SK); session?.removeItem(SK); };
  const save = (d, remember = true) => {
    clear();
    const s = { access_token: d.access_token, refresh_token: d.refresh_token, expires_at: d.expires_at ? d.expires_at * 1000 : Date.now() + (d.expires_in || 3600) * 1000, user: d.user };
    (remember ? local : session)?.setItem(SK, JSON.stringify(s));
    return s;
  };

  let refreshing = null;
  const token = async () => {
    const s = read(); if (!s) return null;
    if (s.expires_at - Date.now() > 60000) return s.access_token;
    refreshing ||= req('/auth/v1/token?grant_type=refresh_token', { method: 'POST', body: { refresh_token: s.refresh_token } })
      .then((d) => save(d, s.where === 'local').access_token)
      .catch((e) => { if (!e.network) clear(); return null; })
      .finally(() => { refreshing = null; });
    return refreshing;
  };
  const authed = async (path, opt = {}) => { const t = await token(); if (!t) throw new AuthError(EXPIRED, 'no_session'); return req(path, { ...opt, token: t }); };

  // Sumber utama nama/username adalah tabel `profiles`; metadata akun dipakai bila tabel belum ada.
  const withProfile = async (u) => {
    if (!u) return u;
    try {
      const [p] = (await authed('/rest/v1/profiles?select=username,name&id=eq.' + encodeURIComponent(u.id))) || [];
      return p ? { ...u, name: p.name || u.name, username: p.username || u.username } : u;
    } catch { return u; }
  };

  return {
    remote: true,
    async restore() {
      if (!read()) return null;
      const t = await token(); if (!t) return null;
      let s = read();
      if (!s.user) { // sesi dari tautan email belum membawa data pengguna
        try { const u = await req('/auth/v1/user', { token: t }); s = { ...s, user: u }; (s.where === 'local' ? local : session)?.setItem(SK, JSON.stringify({ ...s, where: undefined })); }
        catch (e) { if (!e.network) clear(); return null; }
      }
      return withProfile(toUser(s.user));
    },
    // Tautan email (konfirmasi / pemulihan) mendarat di URL#access_token=...; panggil sebelum router membaca hash.
    acceptHash(hash) {
      const p = new URLSearchParams(String(hash || '').replace(/^#/, ''));
      if (p.get('error')) return { error: p.get('error_code') === 'otp_expired' ? 'Tautan sudah kedaluwarsa. Minta tautan baru.' : (p.get('error_description') || 'Tautan tidak valid.').replace(/\+/g, ' ') };
      if (!p.get('access_token') || !p.get('refresh_token')) return null;
      const type = p.get('type') || 'signup';
      save({ access_token: p.get('access_token'), refresh_token: p.get('refresh_token'), expires_in: +p.get('expires_in') || 3600, expires_at: +p.get('expires_at') || 0, user: null }, true); // data pengguna diambil di restore()
      return { type };
    },
    async register({ name, username, email, password }) {
      const d = await req('/auth/v1/signup', { method: 'POST', body: { email, password, data: { name, username } } });
      if (d?.access_token) { save(d, true); return { user: await withProfile(toUser(d.user)), confirm: false }; }
      return { user: null, confirm: true };
    },
    async login(email, password, remember = true) {
      const d = await req('/auth/v1/token?grant_type=password', { method: 'POST', body: { email, password } });
      save(d, remember); return withProfile(toUser(d.user));
    },
    async logout() { const t = await token().catch(() => null); clear(); if (t) { try { await req('/auth/v1/logout', { method: 'POST', token: t }); } catch { /* sesi lokal sudah dihapus */ } } },
    recover: (email) => req('/auth/v1/recover?redirect_to=' + encodeURIComponent(origin + '/'), { method: 'POST', body: { email } }),
    async updatePassword(password) { await authed('/auth/v1/user', { method: 'PUT', body: { password } }); },
    history: async () => (await authed('/rest/v1/results?select=t,mode,level,total,benar,skor&order=t.desc&limit=20')) || [],
    save: (r) => authed('/rest/v1/results', { method: 'POST', body: { t: Date.now(), ...r }, headers: { Prefer: 'return=minimal' } }),
    async clearHistory() { const s = read(); if (s) await authed('/rest/v1/results?user_id=eq.' + encodeURIComponent(s.user.id), { method: 'DELETE' }); },
  };
}

// ---- Cadangan lokal (hanya untuk pengembangan) ----
const enc = new TextEncoder();
const b64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)));
async function hashPw(pw, salt, c) {
  if (!c?.subtle) return 'plain:' + pw; // konteks tidak aman (http di jaringan lokal): tidak ada SubtleCrypto
  const k = await c.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveBits']);
  return b64(await c.subtle.deriveBits({ name: 'PBKDF2', salt: enc.encode(salt), iterations: 120000, hash: 'SHA-256' }, k, 256));
}

export function createLocal({ local = globalThis.localStorage, session = globalThis.sessionStorage, crypto: c = globalThis.crypto } = {}) {
  const U = 'vk20.users', S = 'vk20.session', H = (e) => 'vk20.h.' + e;
  const users = () => jparse(local.getItem(U)) || [];
  const pub = (u) => u && { id: u.email, email: u.email, name: u.name, username: u.username };
  const cur = () => { const e = jparse(session.getItem(S)) || jparse(local.getItem(S)); return users().find((u) => u.email === e) || null; };
  const hist = (e) => jparse(local.getItem(H(e))) || [];
  const need = () => { const u = cur(); if (!u) throw new AuthError(EXPIRED, 'no_session'); return u; };
  return {
    remote: false,
    async restore() { return pub(cur()); },
    async register({ name, username, email, password }) {
      email = email.toLowerCase(); const us = users();
      if (us.some((x) => x.email === email)) throw new AuthError('Email sudah terdaftar.');
      if (us.some((x) => x.username.toLowerCase() === username.toLowerCase())) throw new AuthError('Username sudah dipakai.');
      const salt = c?.getRandomValues ? b64(c.getRandomValues(new Uint8Array(16))) : String(Math.random());
      local.setItem(U, JSON.stringify([...us, { name, username, email, salt, hash: await hashPw(password, salt, c) }]));
      return { user: null, confirm: false };
    },
    async login(email, password, remember = true) {
      const u = users().find((x) => x.email === email.toLowerCase());
      let ok = false;
      if (u) { ok = u.password !== undefined ? u.password === password : u.hash === await hashPw(password, u.salt, c); }
      if (!ok) throw new AuthError(MAP.invalid_credentials);
      if (u.password !== undefined) { // migrasi akun lama (kata sandi polos) ke hash
        const salt = c?.getRandomValues ? b64(c.getRandomValues(new Uint8Array(16))) : String(Math.random());
        const { password: _p, ...rest } = u, hash = await hashPw(password, salt, c);
        local.setItem(U, JSON.stringify(users().map((x) => (x.email === u.email ? { ...rest, salt, hash } : x))));
      }
      local.removeItem(S); session.removeItem(S); (remember ? local : session).setItem(S, JSON.stringify(u.email));
      return pub(u);
    },
    async logout() { local.removeItem(S); session.removeItem(S); },
    async recover() { throw new AuthError('Pemulihan password butuh backend (lihat docs/login-supabase.md).'); },
    async updatePassword() { throw new AuthError('Ubah password butuh backend (lihat docs/login-supabase.md).'); },
    history: async () => hist(need().email),
    async save(r) { const u = need(); local.setItem(H(u.email), JSON.stringify([{ t: Date.now(), ...r }, ...hist(u.email)].slice(0, 20))); },
    async clearHistory() { local.removeItem(H(need().email)); },
  };
}