# Login dengan Supabase

Akun dan riwayat latihan disimpan di Supabase (gratis). Password di-hash oleh server, sesi memakai token yang diperbarui otomatis.
Tanpa konfigurasi, aplikasi memakai cadangan lokal (data hanya di browser itu, untuk pengembangan).

## Setup
1. supabase.com -> New project (simpan password database).
2. SQL Editor -> New query -> tempel isi `supabase/schema.sql` -> Run.
3. Project Settings -> API: salin **Project URL** dan kunci **anon public**.
4. Authentication -> URL Configuration:
   - Site URL: alamat Vercel Anda (mis. `https://kacapi-app.vercel.app`)
   - Redirect URLs: tambahkan alamat yang sama dan `http://localhost:5173`
5. Authentication -> Sign In / Providers -> Email: untuk produksi biarkan "Confirm email" aktif.
6. Lokal: salin `.env.example` ke `.env.local`, isi dua nilainya, lalu `npm run dev`.
7. Vercel: Project -> Settings -> Environment Variables, tambahkan `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY`, lalu Redeploy.

Kunci anon memang publik; yang melindungi data adalah Row Level Security di `schema.sql`. Jangan pernah memakai kunci `service_role` di aplikasi ini.

## Perilaku
- Daftar -> (jika konfirmasi email aktif) tautan konfirmasi dikirim ke email.
- "Ingat saya" dicentang: sesi di localStorage. Tidak dicentang: hilang saat tab ditutup.
- "Lupa password?": isi email di formulir login, klik tautan itu, tautan email membuka halaman `#/reset`.
- Email bawaan Supabase dibatasi beberapa email per jam; untuk produksi pasang SMTP sendiri (Authentication -> SMTP).

## Memeriksa data tersimpan
- Supabase -> Authentication -> Users: daftar akun (password tersimpan sebagai hash, tidak terbaca).
- Supabase -> Table Editor -> `profiles`: username, nama, email. `results`: riwayat latihan per pengguna.
- Bila halaman login menampilkan "Mode lokal", variabel Supabase belum terbaca; isi di Vercel lalu Redeploy.