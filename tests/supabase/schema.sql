-- Jalankan sekali di Supabase: SQL Editor -> New query -> tempel -> Run.

-- Profil pengguna (username unik tanpa membedakan huruf besar/kecil)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text not null,
  name text not null default '',
  email text,
  created_at timestamptz not null default now()
);
alter table public.profiles add column if not exists email text;
create unique index if not exists profiles_username_key on public.profiles (lower(username));
alter table public.profiles enable row level security;
drop policy if exists "profil sendiri (baca)" on public.profiles;
create policy "profil sendiri (baca)" on public.profiles for select using (auth.uid() = id);

-- Saat akun dibuat, salin username/nama dari data pendaftaran.
-- Dari aplikasi: username ganda membuat pendaftaran gagal ("Username sudah dipakai.").
-- Dari dashboard (tanpa username): dibuat otomatis dari email agar pembuatan akun tidak gagal.
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
declare u text := nullif(trim(new.raw_user_meta_data->>'username'), '');
begin
  -- Akun yang dibuat dari dashboard tidak membawa username: buat dari email (tambah akhiran bila sudah dipakai).
  if u is null then
    u := coalesce(nullif(split_part(coalesce(new.email, ''), '@', 1), ''), 'user');
    if exists (select 1 from public.profiles where lower(username) = lower(u)) then
      u := u || '_' || substr(replace(new.id::text, '-', ''), 1, 6);
    end if;
  end if;
  insert into public.profiles (id, username, name, email)
  values (new.id, u, coalesce(new.raw_user_meta_data->>'name', ''), new.email);
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Riwayat latihan: setiap pengguna hanya bisa membaca, menambah, dan menghapus miliknya sendiri
create table if not exists public.results (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  t bigint not null,
  mode text, level text, total int, benar int, skor int
);
create index if not exists results_user_t on public.results (user_id, t desc);
alter table public.results enable row level security;
drop policy if exists "hasil sendiri (baca)" on public.results;
drop policy if exists "hasil sendiri (tambah)" on public.results;
drop policy if exists "hasil sendiri (hapus)" on public.results;
create policy "hasil sendiri (baca)"  on public.results for select using (auth.uid() = user_id);
create policy "hasil sendiri (tambah)" on public.results for insert with check (auth.uid() = user_id);
create policy "hasil sendiri (hapus)" on public.results for delete using (auth.uid() = user_id);