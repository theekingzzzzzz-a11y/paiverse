# PAIVERSE — HIMA PAI UNINUS

Website PAIVERSE dengan Next.js 16, React 19, Tailwind CSS 4, dan integrasi Supabase opsional.

## Menjalankan website

1. Install Node.js versi 20.9 atau lebih baru.
2. Ekstrak ZIP ini, lalu buka terminal pada folder `paiverse2`.
3. Jalankan:

```bash
npm install
npm run dev
```

4. Buka http://localhost:3000.

Website publik dapat dijalankan tanpa Supabase. Halaman kepengurusan akan menampilkan status kosong sampai database dikonfigurasi.

## Mengaktifkan panel admin dan data kepengurusan

1. Buat project di Supabase.
2. Salin `.env.example` menjadi `.env.local`.
3. Isi `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY` dari Project Settings → API.
4. Jalankan SQL pada `supabase/policies.sql` di Supabase SQL Editor.
5. Buat user admin melalui Supabase Authentication dan set `user_metadata.role` menjadi `admin`.
6. Jalankan ulang server development.

Tabel `public.pengurus` perlu memiliki kolom: `id`, `created_at`, `nama`, `jabatan`, `divisi`, `periode`, `foto`, `deskripsi`. Kolom `foto` menyimpan URL gambar.

## Halaman

- `/` Beranda
- `/tentang` Tentang PAIVERSE
- `/kepengurusan` Kepengurusan
- `/sejarah` Sejarah
- `/berita` Berita
- `/agenda` Agenda
- `/dokumentasi` Dokumentasi
- `/arsip` Arsip
- `/kontak` Kontak
- `/admin/login` Login admin
- `/admin/dashboard` Dashboard CMS
- `/admin/kepengurusan` CRUD kepengurusan

## Build production

```bash
npm run build
npm run start
```

Catatan: konten berita, agenda, dokumentasi, dan arsip saat ini berupa konten awal statis; modul CMS aktif yang sudah disiapkan adalah kepengurusan. Integrasi Supabase dan kredensial deployment perlu diisi oleh pemilik project.
