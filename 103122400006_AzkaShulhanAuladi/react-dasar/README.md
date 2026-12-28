# Tugas 4 & Modul 6 — Fundamental React JS & Konsumsi API

**Tugas Praktikum Perancangan dan Pemrograman Web**

- **Nama:** Azka Shulhan Auladi
- **NIM:** 103122400006
- **Program Studi:** S1 Rekayasa Perangkat Lunak — Telkom University

---

## Deskripsi Proyek

Implementasi bertahap materi **Modul 6 (React Dasar)**, **Modul 7 (Konsumsi API dengan Axios, Loading & Error State)**, serta **Tugas 4** menggunakan React + Vite, Tailwind CSS, Axios, dan komponen UI dari **shadcn/ui**:

### Materi Modul 6 — React Dasar
1. **Instalasi dan Setup Vite** — Inisialisasi proyek React + Vite serta konfigurasi Tailwind CSS dan shadcn/ui.
2. **Functional Component (`Sapaan.jsx`)** — Pembuatan komponen fungsional pertama untuk menampilkan teks sapaan.
3. **Props (`CardMahasiswa.jsx`)** — Pengiriman data `nama` dan `nim` dari komponen induk ke komponen anak melalui props.
4. **State (`Counter.jsx`)** — Pengelolaan data dinamis menggunakan hook `useState` pada tombol *Tambah* dan *Reset*.
5. **Penanganan Event (`FormNama.jsx`)** — Menangani event `onChange` pada *controlled input* secara *real-time*.
6. **Render List (`DaftarMahasiswa.jsx`)** — Menampilkan daftar mahasiswa secara dinamis menggunakan `.map()` dan `key` unik.
7. **Gabungan Component, Props, State, & Render List (`App.jsx`)** — Form input untuk menambahkan data mahasiswa baru ke dalam daftar kartu secara langsung.

### Tugas 4 & Modul 7 — Konsumsi API & Tabel shadcn/ui
8. **Daftar Pengguna JSONPlaceholder (`DaftarUser.jsx`)** — Pengambilan data pengguna dari `https://jsonplaceholder.typicode.com/users` menggunakan **Axios**, hook **`useEffect`** untuk *fetching* data awal, dan **`useState`** untuk mengelola state `users`, `loading`, `error`, serta `searchQuery`. Data ditampilkan menggunakan komponen tabel **shadcn/ui** (`Table`, `TableHeader`, `TableBody`, `TableRow`, `TableHead`, `TableCell`, `TableCaption`) lengkap dengan fitur **pencarian client-side** secara *real-time* (berdasarkan nama, username, email, kota, dan perusahaan).

---

## Cara Menjalankan Proyek

```bash
cd 103122400006_AzkaShulhanAuladi
npm install
npm run dev