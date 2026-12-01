import assert from 'node:assert/strict';
import { createRemote, createLocal, translate } from '../src/core/authApi.js';

const store = () => { const m = new Map(); return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k), m }; };
const ok = (name) => console.log('OK  ', name);

// ---- Supabase palsu ----
function fakeServer({ confirm = false } = {}) {
  const users = new Map(), results = [], calls = []; let n = 0, now = Date.now();
  const sess = (u, exp = 3600) => ({ access_token: 'at' + ++n, refresh_token: 'rt' + n, expires_in: exp, user: { id: u.id, email: u.email, user_metadata: u.meta } });
  const json = (status, body) => ({ ok: status < 400, status, text: async () => JSON.stringify(body) });
  const fetch = async (url, o) => {
    const path = url.replace('https://x.supabase.co', ''), body = o.body ? JSON.parse(o.body) : null; calls.push({ path, method: o.method, auth: o.headers.Authorization, body });
    if (path.startsWith('/auth/v1/signup')) {
      if (body.data.username === 'dup') return json(500, { code: 'unexpected_failure', msg: 'Database error saving new user' });
      if (users.has(body.email)) return json(422, { error_code: 'user_already_exists', msg: 'User already registered' });
      const u = { id: 'id-' + body.email, email: body.email, password: body.password, meta: body.data }; users.set(body.email, u);
      return json(200, confirm ? { id: u.id, email: u.email } : sess(u));
    }
    if (path.startsWith('/auth/v1/token?grant_type=password')) {
      const u = users.get(body.email); if (!u || u.password !== body.password) return json(400, { error_code: 'invalid_credentials', msg: 'Invalid login credentials' });
      return json(200, sess(u, u.shortLived ? 30 : 3600));
    }
    if (path.startsWith('/auth/v1/token?grant_type=refresh_token')) return body.refresh_token === 'bad' ? json(400, { error_code: 'refresh_token_not_found' }) : json(200, sess([...users.values()][0]));
    if (path === '/auth/v1/user' && o.method === 'GET') return json(200, { id: 'id-a@b.co', email: 'a@b.co', user_metadata: { name: 'Ani', username: 'ani' } });
    if (path === '/auth/v1/user' && o.method === 'PUT') return body.password.length < 8 ? json(422, { error_code: 'weak_password' }) : json(200, {});
    if (path.startsWith('/auth/v1/recover')) return json(200, {});
    if (path === '/auth/v1/logout') return json(204, null);
    if (path.startsWith('/rest/v1/profiles')) return users.withProfiles ? json(200, [{ username: 'dari_tabel', name: 'Nama Tabel' }]) : json(404, {});
    if (path.startsWith('/rest/v1/results')) {
      if (!o.headers.Authorization) return json(401, { message: 'JWT' });
      if (o.method === 'POST') { results.unshift(body); return json(201, null); }
      if (o.method === 'DELETE') { results.length = 0; return json(204, null); }
      return json(200, results.slice(0, 20));
    }
    return json(404, {});
  };
  return { fetch, users, results, calls };
}
const mk = (srv, extra = {}) => { const local = store(), session = store(); return { local, session, b: createRemote({ url: 'https://x.supabase.co/', key: 'KEY', fetch: srv.fetch, local, session, origin: 'https://app.test', ...extra }) }; };

// daftar + masuk + riwayat
{
  const srv = fakeServer(), { b, local } = mk(srv);
  const r = await b.register({ name: 'Ani', username: 'ani', email: 'a@b.co', password: 'rahasia123' });
  assert.equal(r.confirm, false); assert.equal(r.user.username, 'ani');
  assert.ok(local.getItem('vk20.sess'), 'sesi disimpan');
  await b.save({ mode: 'tantangan', level: 'pemula', total: 5, benar: 4, skor: 80 });
  const h = await b.history(); assert.equal(h.length, 1); assert.equal(h[0].skor, 80);
  assert.ok(srv.calls.find((c) => c.path.startsWith('/rest') && c.method === 'POST').auth.startsWith('Bearer at'), 'memakai token pengguna, bukan anon key');
  await b.clearHistory(); assert.equal((await b.history()).length, 0);
  ok('daftar, simpan, baca, hapus riwayat memakai token pengguna');
}
// kunci publishable baru: hanya header apikey, tanpa Authorization untuk panggilan anonim
{
  const srv = fakeServer(), { b } = mk(srv, { key: 'sb_publishable_abc' });
  await b.register({ name: 'A', username: 'a', email: 'a@b.co', password: 'rahasia123' });
  const signup = srv.calls.find((c) => c.path === '/auth/v1/signup'); assert.equal(signup.auth, undefined);
  await b.login('a@b.co', 'rahasia123'); assert.equal(srv.calls.find((c) => c.path.includes('grant_type=password')).auth, undefined);
  assert.equal((await b.history()).length, 0); assert.ok(srv.calls.at(-1).auth.startsWith('Bearer at'));
  ok('kunci sb_publishable_: apikey saja untuk anonim, token pengguna untuk data');
}
// konfirmasi email
{ const { b, local } = mk(fakeServer({ confirm: true })); const r = await b.register({ name: 'A', username: 'a', email: 'a@b.co', password: 'rahasia123' }); assert.equal(r.confirm, true); assert.equal(local.getItem('vk20.sess'), null); ok('daftar dengan konfirmasi email: belum ada sesi'); }
// galat terjemahan
{
  const srv = fakeServer(), { b } = mk(srv);
  await assert.rejects(b.register({ name: 'A', username: 'dup', email: 'x@y.co', password: 'rahasia123' }), /Username sudah dipakai/);
  await b.register({ name: 'A', username: 'a', email: 'a@b.co', password: 'rahasia123' });
  await assert.rejects(b.register({ name: 'A', username: 'b', email: 'a@b.co', password: 'rahasia123' }), /Email sudah terdaftar/);
  await assert.rejects(b.login('a@b.co', 'salah'), /Email atau password salah/);
  await assert.rejects(b.login('nobody@b.co', 'x'), /Email atau password salah/);
  ok('galat server diterjemahkan (username ganda, email ganda, login salah)');
}
// ingat saya
{
  const srv = fakeServer(), a = mk(srv); await a.b.register({ name: 'A', username: 'a', email: 'a@b.co', password: 'rahasia123' });
  const c = mk(srv); await c.b.login('a@b.co', 'rahasia123', false);
  assert.equal(c.local.getItem('vk20.sess'), null); assert.ok(c.session.getItem('vk20.sess'));
  await c.b.login('a@b.co', 'rahasia123', true);
  assert.ok(c.local.getItem('vk20.sess')); assert.equal(c.session.getItem('vk20.sess'), null);
  ok('"ingat saya": localStorage vs sessionStorage, tidak tersisa di keduanya');
}
// restore, refresh token, logout
{
  const srv = fakeServer(), { b, local, session } = mk(srv); await b.register({ name: 'A', username: 'a', email: 'a@b.co', password: 'rahasia123' });
  const s = JSON.parse(local.getItem('vk20.sess')); s.expires_at = Date.now() + 10_000; local.setItem('vk20.sess', JSON.stringify(s)); // hampir kedaluwarsa
  const u = await b.restore(); assert.equal(u.email, 'a@b.co');
  assert.ok(srv.calls.some((c) => c.path.includes('refresh_token')), 'token diperbarui otomatis');
  s.refresh_token = 'bad'; s.expires_at = 1; local.setItem('vk20.sess', JSON.stringify(s));
  assert.equal(await b.restore(), null); assert.equal(local.getItem('vk20.sess'), null); ok('restore memperbarui token; refresh token tidak sah membersihkan sesi');
  await b.login('a@b.co', 'rahasia123'); await b.logout(); assert.equal(local.getItem('vk20.sess'), null); assert.ok(srv.calls.some((c) => c.path === '/auth/v1/logout')); ok('logout menghapus sesi dan memanggil server');
}
// kegagalan jaringan tidak menghapus sesi
{
  const srv = fakeServer(), { b, local } = mk(srv); await b.register({ name: 'A', username: 'a', email: 'a@b.co', password: 'rahasia123' });
  const s = JSON.parse(local.getItem('vk20.sess')); s.expires_at = 1; local.setItem('vk20.sess', JSON.stringify(s));
  const off = createRemote({ url: 'https://x.supabase.co', key: 'KEY', fetch: async () => { throw new Error('offline'); }, local, session: store() });
  assert.equal(await off.restore(), null); assert.ok(local.getItem('vk20.sess'), 'sesi dipertahankan saat offline');
  await assert.rejects(off.login('a@b.co', 'x'), /Tidak dapat terhubung/); ok('offline: sesi tidak dihapus, pesan jelas');
}
// tautan email
{
  const srv = fakeServer(), { b, local } = mk(srv); srv.users.set('a@b.co', { id: 'id-a@b.co', email: 'a@b.co', password: 'x', meta: {} });
  assert.equal(b.acceptHash('#/praktik'), null); assert.equal(b.acceptHash(''), null);
  assert.match(b.acceptHash('#error=access_denied&error_code=otp_expired&error_description=x').error, /kedaluwarsa/);
  assert.deepEqual(b.acceptHash('#access_token=AT&refresh_token=RT&expires_in=3600&type=recovery'), { type: 'recovery' });
  const u = await b.restore(); assert.equal(u.username, 'ani'); assert.ok(JSON.parse(local.getItem('vk20.sess')).user, 'data pengguna disimpan');
  await b.updatePassword('passwordbaru1'); await assert.rejects(b.updatePassword('pendek'), /terlalu lemah/);
  await b.recover('a@b.co'); assert.ok(srv.calls.at(-1).path.includes(encodeURIComponent('https://app.test/')));
  ok('tautan pemulihan: sesi dari hash, ambil pengguna, ubah password, kirim email pemulihan');
}
// profil dari tabel database
{
  const srv = fakeServer(), { b } = mk(srv); srv.users.withProfiles = true;
  const r = await b.register({ name: 'Ani', username: 'ani', email: 'a@b.co', password: 'rahasia123' });
  assert.equal(r.user.username, 'dari_tabel'); assert.equal((await b.restore()).name, 'Nama Tabel');
  assert.ok(srv.calls.some((c) => c.path.startsWith('/rest/v1/profiles?select=username,name&id=eq.')), 'membaca tabel profiles');
  srv.users.withProfiles = false; assert.equal((await b.login('a@b.co', 'rahasia123')).username, 'ani'); // tabel belum ada: pakai metadata
  ok('profil dibaca dari tabel profiles, cadangan ke metadata akun');
}
// tanpa sesi
{ const { b } = mk(fakeServer()); await assert.rejects(b.history(), /Sesi berakhir/); assert.equal(await b.restore(), null); ok('tanpa sesi: riwayat ditolak'); }
assert.match(translate({}, 429), /Terlalu banyak/);
assert.match(translate({ error_code: 'unexpected_failure', msg: 'Error sending confirmation email' }, 500), /500: unexpected_failure.*Error sending confirmation email/);

// ---- cadangan lokal ----
{
  const local = store(), session = store(), b = createLocal({ local, session });
  await b.register({ name: 'Ani', username: 'ani', email: 'A@b.co', password: 'rahasia123' });
  const raw = local.getItem('vk20.users'); assert.ok(!raw.includes('rahasia123'), 'password tidak tersimpan polos'); assert.ok(raw.includes('"hash"'));
  await assert.rejects(b.register({ name: 'x', username: 'ANI', email: 'z@b.co', password: 'rahasia123' }), /Username sudah dipakai/);
  await assert.rejects(b.login('a@b.co', 'salah'), /salah/);
  const u = await b.login('a@B.co', 'rahasia123', false); assert.equal(u.name, 'Ani'); assert.ok(session.getItem('vk20.session'));
  await b.save({ skor: 1 }); assert.equal((await b.history()).length, 1); await b.clearHistory(); assert.equal((await b.history()).length, 0);
  await b.logout(); assert.equal(await b.restore(), null); await assert.rejects(b.history(), /Sesi berakhir/);
  ok('lokal: password di-hash, username/email unik tanpa beda huruf, riwayat per akun');
}
{ // migrasi akun lama
  const local = store(), session = store(); local.setItem('vk20.users', JSON.stringify([{ name: 'Lama', username: 'lama', email: 'l@b.co', password: 'abc12345' }]));
  const b = createLocal({ local, session }); await b.login('l@b.co', 'abc12345');
  assert.ok(!local.getItem('vk20.users').includes('abc12345')); await b.logout(); await b.login('l@b.co', 'abc12345'); ok('lokal: akun lama dimigrasi ke hash dan tetap bisa masuk');
}
console.log('\nsemua uji autentikasi lulus');