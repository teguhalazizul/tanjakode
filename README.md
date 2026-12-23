# Website Tanjakode

Website dan dashboard admin Tanjakode. Next.js (React), Tailwind CSS, Motion, dan Supabase.

## Menjalankan di komputer

```
npm install
npm run dev
```

Buka http://localhost:3100. Dashboard ada di http://localhost:3100/admin.
Salin `.env.example` menjadi `.env.local`, lalu isi alamat dan publishable key Supabase.

## Membuat akun admin

1. Supabase > Authentication > Users > Add user. Isi email dan kata sandi.
2. Supabase > SQL Editor, jalankan (ganti emailnya):

   ```sql
   insert into public.admins (user_id)
   select id from auth.users where email = 'email-anda';
   ```

3. Supabase > Authentication > Sign In / Providers, matikan "Allow new users to sign up".

Akun yang tidak ada di tabel `admins` tidak bisa mengubah apa pun.

## Deploy ke Vercel

Variabel yang wajib diisi di Settings > Environment Variables:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `NEXT_PUBLIC_SITE_URL` (setelah domain terpasang, contoh `https://nama-domain.my.id`)

## Isi folder

- `src/app/page.tsx`: halaman depan
- `src/app/admin`: dashboard
- `src/lib/resources.ts`: daftar bagian yang bisa dikelola dan kolomnya
- `src/lib/content-default.json`: isi awal, juga dipakai saat build kalau Supabase tidak terjangkau
- `supabase/migrations`: struktur database dan aturan akses
