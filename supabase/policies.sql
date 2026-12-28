-- PAIVERSE / HIMA PAI UNINUS
-- Jalankan setelah tabel public.pengurus sudah dibuat.

alter table public.pengurus enable row level security;

-- Website publik boleh membaca profil pengurus.
drop policy if exists "Public can view pengurus" on public.pengurus;
create policy "Public can view pengurus"
on public.pengurus
for select
to anon, authenticated
using (true);

-- Hanya akun Supabase Auth dengan user_metadata.role = 'admin'
-- yang boleh mengelola data.
drop policy if exists "Admins can insert pengurus" on public.pengurus;
create policy "Admins can insert pengurus"
on public.pengurus
for insert
to authenticated
with check ((auth.jwt() -> 'user_metadata' ->> 'role') = 'admin');

drop policy if exists "Admins can update pengurus" on public.pengurus;
create policy "Admins can update pengurus"
on public.pengurus
for update
to authenticated
using ((auth.jwt() -> 'user_metadata' ->> 'role') = 'admin')
with check ((auth.jwt() -> 'user_metadata' ->> 'role') = 'admin');

drop policy if exists "Admins can delete pengurus" on public.pengurus;
create policy "Admins can delete pengurus"
on public.pengurus
for delete
to authenticated
using ((auth.jwt() -> 'user_metadata' ->> 'role') = 'admin');
