# Setup Lokal Supabase

## 1. Siapkan skema dan kelas

1. Buka proyek Supabase, pilih **SQL Editor**, lalu jalankan seluruh isi [`supabase/schema.sql`](./supabase/schema.sql).
2. Buat satu kelas dan salin UUID yang dikembalikan:

   ```sql
   insert into public.classes (name)
   values ('Kelas SI 3A')
   returning id;
   ```

## 2. Buat akun pengelola pertama

1. Jalankan aplikasi lokal seperti pada langkah 4, lalu daftar menggunakan email yang dapat diakses dan verifikasi kode email.
2. Setelah akun terdaftar, buka **Authentication → Users** di Supabase dan salin UUID user tersebut. Verifikasi akun tanpa keanggotaan kelas dapat menampilkan pesan bahwa akses kelas belum tersedia; lanjutkan dengan langkah berikut.
3. Di SQL Editor, tambahkan user ke kelas menggunakan UUID kelas dan UUID user dari langkah sebelumnya. Pilih `korti` atau `admin` untuk pengelola:

   ```sql
   insert into public.class_members (class_id, user_id, role, status)
   values ('<UUID_KELAS>', '<UUID_USER>', 'korti', 'approved');
   ```

Untuk menggunakan approval gate, akun bootstrap harus memakai role `admin` dan status `approved`; role `korti` tetap dapat mengelola konten kelas tetapi tidak meninjau permintaan anggota. Anggota biasa sebaiknya mendaftar dan mengirim permintaan dari aplikasi; baris baru akan dibuat otomatis sebagai `member` berstatus `pending`. Jika perlu membuat permintaan lewat SQL:

```sql
insert into public.class_members (class_id, user_id, role, status)
values ('<UUID_KELAS>', '<UUID_USER>', 'member', 'pending');
```

## 3. Isi konfigurasi lokal

`config.js` diabaikan oleh Git. Jangan menambahkan kredensial ke file lain atau menggunakan `service_role`.

Jika `config.js` belum ada, salin [`config.example.js`](./config.example.js) menjadi `config.js`, lalu isi:

- `url`: **Project URL** dari **Project Settings → API**.
- `anonKey`: **anon/public (publishable) key** dari **Project Settings → API**.
- `classId`: UUID kelas yang dikembalikan saat membuat baris `public.classes`.

Gunakan hanya public anon/publishable key di browser, bukan `service_role`.

## 4. Jalankan melalui HTTP lokal

Dari folder aplikasi, jalankan salah satu opsi:

- VS Code **Live Server**.
- `npx serve .`
- `python -m http.server 8000`

Buka URL localhost yang ditampilkan server, misalnya `http://localhost:8000`. Jangan buka `index.html` lewat `file://`.

## 5. Atur URL Auth dan verifikasi

- Di Supabase, buka **Authentication → URL Configuration**. Atur **Site URL** ke origin lokal (misalnya `http://localhost:8000`) dan tambahkan origin/redirect lokal ke **Redirect URLs** bila menggunakan tautan email.
- Jika memakai kode OTP, pastikan template email konfirmasi dan pemulihan sandi menampilkan token OTP (`{{ .Token }}`).
- Di browser Console, `RMCDB.isConfigured()` harus bernilai `true`. Setelah login, `await RMCDB.getSession()` harus mengembalikan sesi.
- Pastikan role user tersedia di `public.class_members` untuk pasangan `class_id` dan `user_id` yang benar:

  ```sql
  select class_id, user_id, role, status
  from public.class_members
  where class_id = '<UUID_KELAS>'
    and user_id = '<UUID_USER>';
  ```

Role `korti` atau `admin` dapat mengelola data kelas; role `member` hanya untuk anggota.
