# Tugas 4 — Fundamental React JS (Modul 6)

Implementasi **Modul 6 — React Dasar** menggunakan Vite + React.

- **Nama:** Ahmad Shofi
- **NIM:** 103122400024
- **Kelas / Mata Kuliah:** PPW (SE-08-01)

## Struktur Folder

```text
103122400024_Ahmad Shofi/
├── README.md
├── screenshot/
└── modul-6-react-dasar/
    └── src/
        ├── App.jsx
        ├── index.css
        ├── main.jsx
        └── components/
            ├── Sapaan.jsx
            ├── CardMahasiswa.jsx
            ├── Counter.jsx
            ├── FormNama.jsx
            └── DaftarMahasiswa.jsx
```

## Fitur & Komponen

- `Sapaan.jsx` — Functional component dasar.
- `CardMahasiswa.jsx` — Menampilkan data mahasiswa lewat props (`nama`, `nim`).
- `Counter.jsx` — State `useState` & event handler (`Tambah`, `Reset`).
- `FormNama.jsx` — Controlled input dengan `value` dan `onChange`.
- `DaftarMahasiswa.jsx` — Contoh render list dengan `key` unik.
- `App.jsx` — Menggabungkan komponen serta form tambah mahasiswa dinamis (dengan validasi input kosong & submit `Enter`).
- `index.css` — Styling editorial ringan (palet hangat, layout grid responsif).

## Cara Menjalankan

```powershell
cd modul-6-react-dasar
npm install
npm run dev
```

Build produksi:

```powershell
npm run build
```