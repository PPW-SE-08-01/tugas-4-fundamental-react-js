# Tugas 4 & Modul 6 — Fundamental React JS & Konsumsi API

**Tugas Praktikum Perancangan dan Pemrograman Web**

- **Nama:** Aradea Satria Permana
- **NIM:** 103122400014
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
7. **Gabungan Component, Props, State, & Render List (`LatihanMahasiswa.jsx`)** — Form input untuk menambahkan data mahasiswa baru ke dalam daftar kartu secara langsung.

### Tugas 4 & Modul 7 — Konsumsi API & Tabel shadcn/ui
8. **Daftar Pengguna JSONPlaceholder (`DaftarUser.jsx`)** — Pengambilan data pengguna dari `https://jsonplaceholder.typicode.com/users` menggunakan **Axios**, hook **`useEffect`** untuk *fetching* data awal, dan **`useState`** untuk mengelola state `users`, `loading`, `error`, serta `searchQuery`. Data ditampilkan menggunakan komponen tabel **shadcn/ui** (`Table`, `TableHeader`, `TableBody`, `TableRow`, `TableHead`, `TableCell`, `TableCaption`) lengkap dengan fitur **pencarian client-side** secara *real-time* (berdasarkan nama, username, email, kota, perusahaan, telepon, dan website).

---

## Cara Menjalankan Proyek

```bash
cd 103122400014_AradeaSatriaPermana/react-dasar
npm install
npm run dev
```

Aplikasi akan berjalan secara lokal pada `http://localhost:5173`.

Untuk memeriksa linting dan build produksi:

```bash
npm run lint
npm run build
```

---

## Screenshot Hasil Praktikum

### 1. Tugas 4 — Tabel Pengguna JSONPlaceholder (Axios + shadcn/ui)

Menampilkan seluruh data pengguna (10 pengguna) dari JSONPlaceholder API dalam tabel `shadcn/ui` dengan penanganan loading state, error state, dan tombol muat ulang.

![Tugas 4 Tabel Pengguna](./screenshot/01-tugas4-tabel-users.png)

### 2. Tugas 4 — Fitur Pencarian Client-Side

Menyaring data pengguna secara *real-time* di sisi klien berdasarkan kata kunci yang diketik pada kolom pencarian.

![Tugas 4 Pencarian Client-Side](./screenshot/02-tugas4-pencarian.png)

### 3. Modul 6 — Fundamental React JS (Component, Props, State, Event, Render List, & Latihan Gabungan)

Seluruh implementasi materi dan latihan Modul 6 dapat diakses melalui tab **Modul 6: React Dasar**.

![Modul 6 Fundamental React JS](./screenshot/03-modul6-react-dasar.png)

---

## Struktur Folder

```text
103122400014_AradeaSatriaPermana/
├── README.md
├── .gitignore
├── screenshot/
│   ├── 01-tugas4-tabel-users.png
│   ├── 02-tugas4-pencarian.png
│   └── 03-modul6-react-dasar.png
└── react-dasar/
    ├── components.json
    ├── index.html
    ├── jsconfig.json
    ├── package.json
    ├── vite.config.js
    ├── public/
    │   └── favicon.svg
    └── src/
        ├── App.css
        ├── App.jsx
        ├── index.css
        ├── main.jsx
        ├── lib/
        │   └── utils.js
        └── components/
            ├── CardMahasiswa.jsx
            ├── Counter.jsx
            ├── DaftarMahasiswa.jsx
            ├── DaftarUser.jsx
            ├── FormNama.jsx
            ├── LatihanMahasiswa.jsx
            ├── Sapaan.jsx
            └── ui/
                ├── badge.jsx
                ├── button.jsx
                ├── card.jsx
                ├── input.jsx
                └── table.jsx
```
