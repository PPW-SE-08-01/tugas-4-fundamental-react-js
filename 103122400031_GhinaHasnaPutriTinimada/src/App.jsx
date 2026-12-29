import { useState } from 'react';
import Sapaan from './components/Sapaan';
import CardMahasiswa from './components/CardMahasiswa';
import Counter from './components/Counter';
import FormNama from './components/FormNama';
import DaftarMahasiswa from './components/DaftarMahasiswa';

const MATERI = ['Semua', 'Component & JSX', 'Props', 'State & Event', 'Render List'];
function App() {
  const [aktif, setAktif] = useState('Semua');
  const tampil = (materi) => aktif === 'Semua' || aktif === materi;
  return (
    <main className="app-shell">
      <header className="topbar"><a className="brand" href="#"><span className="brand-mark">R</span><span>RuangReact<small>MODUL PRAKTIKUM 06</small></span></a><span className="topbar-note">Perancangan dan Pemrograman Web</span></header>
      <div className="page-content">
        <div className="page-heading"><div><p className="eyebrow">FUNDAMENTAL REACT JS</p><h1>Belajar React, satu komponen<br/><em>pada satu waktu.</em></h1></div><div className="heading-index"><strong>06</strong><span>MODUL</span></div></div>
        <Sapaan />
        <nav className="modul-nav"><div className="modul-nav__list">{MATERI.map((item) => <button key={item} type="button" className={`nav-pill ${aktif === item ? 'nav-pill--aktif' : ''}`} onClick={() => setAktif(item)}>{item}</button>)}</div></nav>
        {tampil('Component & JSX') && <section className="seksi-card"><header className="seksi-card__header"><span className="badge-subbab">6.3</span><div><h2 className="seksi-card__judul">Functional Component & JSX</h2><p className="seksi-card__ringkasan">Membangun antarmuka dari komponen fungsional yang dapat digunakan kembali.</p></div></header><p>React membagi tampilan menjadi komponen-komponen kecil. Komponen Sapaan di atas merupakan contoh functional component.</p></section>}
        {tampil('Props') && <section className="seksi-card"><header className="seksi-card__header"><span className="badge-subbab">6.4</span><div><h2 className="seksi-card__judul">Mengirim Data dengan Props</h2><p className="seksi-card__ringkasan">Props mengirim data dari komponen induk ke komponen anak.</p></div></header><div className="kartu-grid"><CardMahasiswa nama="Ghina Hasna Putri Tinimada" nim="103122400031" programStudi="S1 Rekayasa Perangkat Lunak" kelas="SE-08-01" fokusMinat="Frontend" /></div><p className="code-caption">Data nama, NIM, program studi, kelas, dan fokus minat dikirim melalui props ke CardMahasiswa.</p></section>}
        {tampil('State & Event') && <section className="seksi-card"><header className="seksi-card__header"><span className="badge-subbab">6.5</span><div><h2 className="seksi-card__judul">State & Penanganan Event</h2><p className="seksi-card__ringkasan">Mengelola data yang berubah dan merespons interaksi pengguna.</p></div></header><Counter /><FormNama /></section>}
        {tampil('Render List') && <section className="seksi-card"><header className="seksi-card__header"><span className="badge-subbab">6.6–6.7</span><div><h2 className="seksi-card__judul">Render List & Mini App</h2><p className="seksi-card__ringkasan">Menampilkan, mencari, memfilter, menambah, dan menghapus data mahasiswa.</p></div></header><DaftarMahasiswa /></section>}
        <footer className="footer"><span>RUANGREACT · MODUL 06</span><span>Dibuat oleh Ghina Hasna Putri Tinimada · 103122400031</span></footer>
      </div>
    </main>
  );
}
export default App;
