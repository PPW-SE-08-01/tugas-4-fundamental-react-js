# Modul 6 — Fundamental React JS

**Tugas Praktikum Pemrograman Web**  
- **Nama:** Nadia Tambunan  
- **NIM:** 103122400005  

---

## Deskripsi Proyek

Implementasi materi dasar React JS menggunakan Vite secara bertahap sesuai urutan modul praktikum:
1. **Instalasi dan Setup Vite** — Inisialisasi proyek React + Vite serta instalasi dependensi.
2. **Functional Component** (`Sapaan.jsx`) — Pembuatan komponen fungsional pertama untuk menampilkan teks sapaan.
3. **Props** (`CardMahasiswa.jsx`) — Pengiriman data `nama` dan `nim` dari komponen induk ke komponen anak melalui props.
4. **State** (`Counter.jsx`) — Pengelolaan data dinamis menggunakan hook `useState` pada tombol *Tambah* dan *Reset*.
5. **Penanganan Event** (`FormNama.jsx`) — Menangani event `onChange` pada input teks secara *real-time*.
6. **Render List** (`DaftarMahasiswa.jsx`) — Menampilkan daftar mahasiswa secara dinamis menggunakan `.map()` dan `key`.
7. **Gabungan State, Event, & Render List** (`App.jsx`) — Form input untuk menambahkan data mahasiswa baru ke dalam daftar kartu mahasiswa secara langsung.

---

## Cara Menjalankan Proyek

```bash
cd 103122400005_NadiaTambunan/react-dasar
npm install
npm run dev
```

Untuk memeriksa linting dan build produksi:

```bash
npm run lint
npm run build
```

---

## Screenshot Hasil Praktikum

### 1. Instalasi & Menjalankan Server Vite
Menjalankan `npm run dev` pada folder `react-dasar` hingga server Vite aktif di localhost.

![Instalasi dan Menjalankan Vite](screenshot/01-instalasi-vite.png)

### 2. Functional Component (`Sapaan.jsx`)
Menampilkan komponen fungsional pertama berisi judul selamat datang dan deskripsi singkat.

![Functional Component](screenshot/02-functional-component.png)

### 3. Props (`CardMahasiswa.jsx`)
Menampilkan kartu mahasiswa menggunakan data `nama` dan `nim` yang dikirim melalui `props`.

![Props](screenshot/03-props.png)

### 4. State (`Counter.jsx`)
Penggunaan hook `useState(0)` untuk menambah nilai hitungan saat tombol **Tambah** diklik dan mengembalikannya ke `0` saat tombol **Reset** diklik.

![State Counter](screenshot/04-state-counter.png)

### 5. Penanganan Event (`FormNama.jsx`)
Penggunaan event `onChange` pada input nama untuk memperbarui teks sapaan secara langsung.

![Penanganan Event](screenshot/05-event-form-nama.png)

### 6. Render List (`DaftarMahasiswa.jsx`)
Merender array objek mahasiswa menjadi kumpulan komponen `CardMahasiswa` menggunakan `.map()`.

![Render List](screenshot/06-render-list.png)

### 7. Gabungan State, Event, & Render List (`App.jsx`)
Aplikasi terpadu dengan form input Nama & NIM untuk menambahkan data mahasiswa baru ke dalam daftar secara interaktif.

![Gabungan Tambah Mahasiswa](screenshot/07-gabungan-tambah-mahasiswa.png)

---

## Struktur Folder

```text
103122400005_NadiaTambunan/
├── README.md
├── screenshot/
│   ├── 01-instalasi-vite.png
│   ├── 02-functional-component.png
│   ├── 03-props.png
│   ├── 04-state-counter.png
│   ├── 05-event-form-nama.png
│   ├── 06-render-list.png
│   └── 07-gabungan-tambah-mahasiswa.png
└── react-dasar/
    ├── public/
    │   └── favicon.svg
    ├── src/
    │   ├── components/
    │   │   ├── CardMahasiswa.jsx
    │   │   ├── Counter.jsx
    │   │   ├── DaftarMahasiswa.jsx
    │   │   ├── FormNama.jsx
    │   │   └── Sapaan.jsx
    │   ├── App.css
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    ├── eslint.config.js
    ├── index.html
    ├── package.json
    └── vite.config.js
```
