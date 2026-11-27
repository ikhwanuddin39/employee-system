# Employee Management System

Aplikasi *employee management* berbasis Angular untuk mendemonstrasikan alur login, pengelolaan daftar karyawan, penambahan data karyawan, dan halaman detail karyawan.

## Teknologi

- Angular 21
- Angular Material
- Tailwind CSS
- RxJS
- TypeScript
- Vitest

## Persyaratan

- Node.js 20 atau lebih baru
- npm 10 atau lebih baru

## Instalasi

```bash
npm install
```

## Menjalankan Aplikasi

```bash
npm start
```

Buka `http://localhost:4200/` pada browser.

## Kredensial Demo

Gunakan kredensial berikut pada halaman login:

```text
Username: admin
Password: password
```

Status login disimpan pada `localStorage` browser.

## Fitur

- Login dengan validasi form dan data kredensial *hardcoded*
- Daftar 100 data karyawan dummy
- Paging dengan pilihan jumlah data per halaman
- Sorting pada kolom tabel
- Pencarian berdasarkan nama
- Filter berdasarkan group menggunakan aturan pencarian AND
- Penyimpanan pencarian, filter, sorting, dan pagination pada query URL
- Form penambahan karyawan dengan validasi seluruh field wajib
- Validasi format email dan batas tanggal lahir
- Pencarian pada pilihan group
- Halaman detail dengan format mata uang Rupiah
- Navigasi kembali sambil mempertahankan filter dan pencarian sebelumnya
- Notifikasi aksi Edit dan Delete dengan warna yang berbeda

## Konfigurasi Environment

Konfigurasi environment berada di:

```text
src/environments/environment.ts
```

Contoh konfigurasi:

```typescript
export const environment = {
  production: false,
  apiUrl: 'https://your-api.com/api',
};
```

Pada implementasi saat ini, data karyawan dan autentikasi menggunakan mock data dan tidak memerlukan backend atau koneksi API. Penambahan, pengubahan, dan penghapusan data bersifat sementara pada memori aplikasi.

Ketika aplikasi nantinya terhubung ke backend, gunakan `apiUrl` sebagai URL dasar API.

## Perintah Pengembangan

Menjalankan server pengembangan:

```bash
npm start
```

Membuat build produksi:

```bash
npm run build
```

Menjalankan unit test:

```bash
npm test
```

Build produksi akan disimpan pada direktori `dist/`.
