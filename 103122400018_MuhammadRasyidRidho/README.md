

# Tugas 4 — Fundamental React JS

Implementasi materi dasar **React JS** menggunakan **Vite** untuk Praktikum Pemrograman Web, dengan tampilan **hitam minimalis** (teks putih, kombinasi abu-abu sesuai hierarki, dan outline putih) yang selaras dengan tugas sebelumnya.

## Identitas Mahasiswa
- **Nama:** Muhammad Rasyid Ridho
- **NIM:** 103122400018
- **Kelas:** SE-08-01

## Materi yang Diimplementasikan
1. **Functional Component** (`src/components/Sapaan.jsx`) — Komponen fungsional sederhana dengan JSX.
2. **Props** (`src/components/CardMahasiswa.jsx`) — Pengiriman data `nama`, `nim`, dan `jurusan` dari komponen induk.
3. **State** (`src/components/Counter.jsx`) — Pengelolaan state hitungan menggunakan `useState` (tambah, kurang, reset).
4. **Penanganan Event** (`src/components/FormNama.jsx`) — Menangkap perubahan input secara real-time melalui `onChange`.
5. **Render List** (`src/components/DaftarMahasiswa.jsx`) — Menampilkan daftar mahasiswa secara dinamis dengan `.map()`.
6. **Gabungan (State, Event, & Render List)** (`src/App.jsx`) — Form tambah mahasiswa (`onSubmit`) dan fitur hapus item secara interaktif.

## Struktur Folder
```text
103122400018_MuhammadRasyidRidho/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx
    ├── index.css
    ├── App.jsx
    └── components/
        ├── Sapaan.jsx
        ├── CardMahasiswa.jsx
        ├── Counter.jsx
        ├── FormNama.jsx
        └── DaftarMahasiswa.jsx
```

## Cara Menjalankan
```bash
cd tugas-4-fundamental-react-js/103122400018_MuhammadRasyidRidho
npm install
npm run dev
```

Untuk build produksi:
```bash
npm run build
```
