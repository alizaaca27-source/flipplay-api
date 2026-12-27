# FlipPlay — Laravel REST API

## 1. Deskripsi Proyek

FlipPlay adalah aplikasi berbasis web dan REST API yang dikembangkan menggunakan Laravel untuk mengelola informasi film dan serial. Aplikasi ini menyediakan fitur autentikasi pengguna, pengelolaan media berdasarkan hak akses, serta pengelolaan koleksi media pribadi.

FlipPlay memiliki dua jenis role, yaitu **User** dan **Creator**. User dapat melihat dan mengelola koleksi media pribadi, sedangkan Creator memiliki akses untuk mengelola data media melalui Creator Studio.

## 2. Teknologi yang Digunakan

- PHP 8.5
- Laravel 12
- MySQL
- JavaScript
- HTML dan CSS
- JWT Authentication
- Eloquent ORM
- Postman
- TMDB API
- Git dan GitHub

## 3. Fitur yang Telah Diimplementasikan

### A. Autentikasi
- Registrasi akun.
- Login menggunakan JWT.
- Logout.
- Mendapatkan informasi pengguna yang sedang login.
- Proteksi endpoint menggunakan token Bearer.

### B. Role-Based Access Control (RBAC)
- Role User dan Creator.
- Pembatasan akses berdasarkan role.
- Endpoint Creator hanya dapat diakses oleh akun dengan role Creator.

### C. Pengelolaan Media
- Melihat daftar media.
- Melihat detail media.
- Menambahkan media.
- Mengubah data media.
- Menghapus media.
- Validasi data menggunakan Form Request.

### D. Pengelolaan Koleksi
- Menambahkan media ke koleksi pribadi.
- Melihat daftar koleksi.
- Menghapus media dari koleksi.

### E. Creator Studio
- Halaman khusus Creator.
- Pengelolaan data media.
- Integrasi pencarian media melalui TMDB API.
- Dukungan pengelolaan informasi poster media.

## 4. Persyaratan Instalasi

Pastikan perangkat sudah memiliki:
- PHP dan Composer.
- MySQL atau XAMPP.
- Node.js dan npm.
- Git.

## 5. Instalasi dan Konfigurasi

### Langkah 1 — Clone Repository

```bash
git clone https://github.com/alizaaca27-source/flipplay-api.git
```

Masuk ke folder proyek:

```bash
cd flipplay-api
```

### Langkah 2 — Install Dependency

```bash
composer install
```

```bash
npm install
```

### Langkah 3 — Konfigurasi Environment

Salin file `.env.example` menjadi `.env`.

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Sesuaikan konfigurasi database pada file `.env`:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=flipplay_api
DB_USERNAME=root
DB_PASSWORD=
```

Sesuaikan juga konfigurasi TMDB jika ingin menggunakan integrasi pencarian media:

```env
TMDB_READ_ACCESS_TOKEN=isi_token_tmdb
```

Jangan membagikan token atau kredensial pribadi ke repository publik.

### Langkah 4 — Generate Application Key

```bash
php artisan key:generate
```

### Langkah 5 — Migrasi Database

Pastikan MySQL sudah aktif, kemudian jalankan:

```bash
php artisan migrate
```

Jika membutuhkan data demo dan seeder tersedia:

```bash
php artisan db:seed --class=FlipPlayDemoSeeder
```

### Langkah 6 — Menjalankan Aplikasi

Jalankan server Laravel:

```bash
php artisan serve
```

Jalankan frontend asset jika diperlukan:

```bash
npm run dev
```

Aplikasi dapat diakses melalui:

```text
http://127.0.0.1:8000
```

Base URL API:

```text
http://127.0.0.1:8000/api
```

## 6. Cara Menggunakan Aplikasi

### User
1. Buka halaman FlipPlay.
2. Registrasi akun atau login.
3. Setelah berhasil login, pengguna dapat mengakses fitur sesuai role User.
4. Jelajahi media yang tersedia.
5. Tambahkan media ke koleksi pribadi.
6. Lihat atau hapus media dari koleksi.

### Creator
1. Login menggunakan akun dengan role Creator.
2. Masuk ke halaman Creator Studio.
3. Kelola informasi media.
4. Gunakan fitur pencarian TMDB untuk membantu menemukan informasi media.
5. Simpan perubahan data media.

### Pengujian REST API
1. Jalankan server Laravel.
2. Buka Postman.
3. Gunakan Base URL `http://127.0.0.1:8000/api`.
4. Lakukan request sesuai endpoint yang tersedia.
5. Untuk endpoint yang membutuhkan autentikasi, gunakan token JWT pada bagian Authorization dengan tipe Bearer Token.
6. Periksa response dan HTTP status code.

## 7. Database

Database utama yang digunakan adalah MySQL dengan nama `flipplay_api`.

Tabel utama:
- `users`: menyimpan data pengguna dan role.
- `media`: menyimpan informasi film atau serial.
- `media_user`: tabel pivot untuk relasi koleksi antara pengguna dan media.

Relasi antara User dan Media menggunakan relasi many-to-many melalui tabel pivot `media_user`.

## 8. Repository

GitHub Repository:

https://github.com/alizaaca27-source/flipplay-api

Branch pengembangan Modul 6:

`feature/modul6`

---

**Catatan:** README ini merupakan dokumentasi Pra-UAP. Dokumentasi akan diperbarui setelah UAP sesuai Development Challenge dan hasil implementasi fitur lanjutan.
