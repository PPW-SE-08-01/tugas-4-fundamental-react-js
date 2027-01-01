import { useMemo, useState } from 'react';
import CardMahasiswa from './CardMahasiswa';

const DATA_AWAL = [
  { id: 1, nim: '103122400031', nama: 'Ghina Hasna Putri Tinimada', programStudi: 'S1 Rekayasa Perangkat Lunak', kelas: 'SE-08-01', fokusMinat: 'Frontend' },
  { id: 2, nim: '103122400042', nama: 'Chiara Calina Devi', programStudi: 'S1 Rekayasa Perangkat Lunak', kelas: 'SE-08-01', fokusMinat: 'UI/UX' },
  { id: 3, nim: '103122400058', nama: 'Ahmad Shofi', programStudi: 'S1 Rekayasa Perangkat Lunak', kelas: 'SE-08-01', fokusMinat: 'Backend' },
  { id: 4, nim: '103122400067', nama: 'Soma Nur Alif', programStudi: 'S1 Informatika', kelas: 'IF-08-01', fokusMinat: 'Data' },
];
const PILIHAN_MINAT = ['Semua', 'Frontend', 'Backend', 'UI/UX', 'Data'];

function DaftarMahasiswa() {
  const [daftar, setDaftar] = useState(DATA_AWAL);
  const [nama, setNama] = useState('');
  const [nim, setNim] = useState('');
  const [minat, setMinat] = useState('Frontend');
  const [pencarian, setPencarian] = useState('');
  const [filter, setFilter] = useState('Semua');
  const [pesan, setPesan] = useState('');

  function tambahMahasiswa(e) {
    e.preventDefault();
    const namaBersih = nama.trim();
    const nimBersih = nim.trim();
    if (namaBersih.length < 3) return setPesan('Nama minimal 3 karakter.');
    if (!/^\d{6,15}$/.test(nimBersih)) return setPesan('NIM harus berupa 6–15 angka.');
    if (daftar.some((m) => m.nim === nimBersih)) return setPesan('NIM sudah terdaftar.');
    setDaftar((data) => [{ id: Date.now(), nim: nimBersih, nama: namaBersih, programStudi: 'S1 Rekayasa Perangkat Lunak', kelas: 'SE-08-01', fokusMinat: minat }, ...data]);
    setNama(''); setNim(''); setPesan('Mahasiswa berhasil ditambahkan.');
  }

  const hasil = useMemo(() => daftar.filter((m) =>
    (filter === 'Semua' || m.fokusMinat === filter) &&
    (m.nama.toLowerCase().includes(pencarian.toLowerCase()) || m.nim.includes(pencarian))
  ), [daftar, filter, pencarian]);

  return (
    <div className="manajer-layout">
      <form className="manajer-form" onSubmit={tambahMahasiswa}>
        <h3 className="manajer-form__judul">Tambah Mahasiswa</h3>
        <p className="manajer-form__sub">Isi data berikut untuk menambahkan mahasiswa ke daftar.</p>
        <div className="field"><label htmlFor="nama-mhs">Nama Lengkap</label><input id="nama-mhs" value={nama} onChange={(e) => setNama(e.target.value)} placeholder="Nama mahasiswa" /></div>
        <div className="field"><label htmlFor="nim-mhs">NIM</label><input id="nim-mhs" value={nim} onChange={(e) => setNim(e.target.value)} placeholder="Nomor induk mahasiswa" /></div>
        <div className="field"><label htmlFor="minat-mhs">Fokus Minat</label><select id="minat-mhs" value={minat} onChange={(e) => setMinat(e.target.value)}><option>Frontend</option><option>Backend</option><option>UI/UX</option><option>Data</option></select></div>
        <button className="btn-primary" type="submit">Tambah Data</button>
        {pesan && <p className="alert alert-success">{pesan}</p>}
      </form>
      <div className="manajer-content">
        <div className="stat-row"><div className="stat-item"><strong className="stat-item__angka">{daftar.length}</strong><span className="stat-item__label">Total mahasiswa</span></div><div className="stat-item"><strong className="stat-item__angka">{hasil.length}</strong><span className="stat-item__label">Hasil ditampilkan</span></div></div>
        <div className="field"><label htmlFor="cari-mhs">Cari mahasiswa</label><input id="cari-mhs" value={pencarian} onChange={(e) => setPencarian(e.target.value)} placeholder="Cari nama atau NIM..." /></div>
        <div className="filter-group">{PILIHAN_MINAT.map((item) => <button type="button" key={item} className={`filter-pill ${filter === item ? 'filter-pill--aktif' : ''}`} onClick={() => setFilter(item)}>{item}</button>)}</div>
        <div className="kartu-grid">{hasil.map((m) => <CardMahasiswa key={m.id} {...m} onHapus={() => setDaftar((data) => data.filter((x) => x.id !== m.id))} />)}</div>
        {hasil.length === 0 && <p className="empty-state">Tidak ada mahasiswa yang cocok.</p>}
      </div>
    </div>
  );
}
export default DaftarMahasiswa;
