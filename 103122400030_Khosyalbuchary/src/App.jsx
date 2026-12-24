import { useState } from 'react';
import './App.css';

// 1. Functional Component
function FunctionalComponentDemo() {
  return (
    <div className="card">
      <span className="badge badge-indigo">Konsep 01 • Functional Component</span>
      <h2>Halo, Selamat Datang di React Lab!</h2>
      <p className="muted">
        Halaman ini dirender menggunakan <strong>Functional Component</strong> React—fungsi JavaScript yang mengembalikan elemen UI (JSX) yang rapi dan mudah digunakan kembali.
      </p>
      <div className="info-box">
        Ini adalah contoh komponen pertama pada praktikum Fundamental React JS.
      </div>
    </div>
  );
}

// Komponen reusable untuk Props & Render List
function StudentCard({ nama, nim, role }) {
  return (
    <div className="student-card">
      <div>
        <h3>{nama}</h3>
        <p className="nim">NIM: {nim}</p>
      </div>
      {role && <span className="role-pill">{role}</span>}
    </div>
  );
}

// 2. Props
function PropsDemo() {
  return (
    <div className="card">
      <span className="badge badge-sky">Konsep 02 • Props</span>
      <h2>Mengirim Data ke Komponen</h2>
      <p className="muted">
        Dua kartu di bawah memakai satu komponen <code>StudentCard</code> dengan <strong>props</strong> yang berbeda.
      </p>
      <div className="list-stack">
        <StudentCard nama="Ani" nim="10121001" role="Frontend" />
        <StudentCard nama="Budi" nim="10121002" role="Backend" />
      </div>
    </div>
  );
}

// 3. State
function StateDemo() {
  const [count, setCount] = useState(0);

  return (
    <div className="card">
      <span className="badge badge-green">Konsep 03 • State (useState)</span>
      <h2>Counter Interaktif</h2>
      <div className="counter-box">
        <p className="counter-label">TOTAL KLIK</p>
        <p className="counter-value">{count}</p>
        <div className="btn-row">
          <button className="btn btn-outline" onClick={() => setCount(count - 1)}>- Kurang</button>
          <button className="btn btn-green" onClick={() => setCount(count + 1)}>+ Tambah</button>
          <button className="btn btn-neutral" onClick={() => setCount(0)}>Reset</button>
        </div>
      </div>
    </div>
  );
}

// 4. Penanganan Event
function EventDemo() {
  const [nama, setNama] = useState('');

  return (
    <div className="card">
      <span className="badge badge-amber">Konsep 04 • Penanganan Event</span>
      <h2>Sapaan Real-Time (onChange)</h2>
      <label className="label">Ketik nama</label>
      <input
        type="text"
        className="input"
        value={nama}
        onChange={(e) => setNama(e.target.value)}
        placeholder="Contoh: Ani"
      />
      <div className="greeting-box">
        {nama.trim() ? (
          <>Halo, <strong>{nama}</strong>! Semangat belajar React.</>
        ) : (
          'Hasil sapaan akan muncul saat kamu mulai mengetik...'
        )}
      </div>
    </div>
  );
}

// 5. Render List
function RenderListDemo() {
  const members = [
    { id: 1, nama: 'Ani', nim: '10121001', role: 'Frontend' },
    { id: 2, nama: 'Budi', nim: '10121002', role: 'Backend' },
    { id: 3, nama: 'Citra', nim: '10121003', role: 'UI/UX' },
  ];

  return (
    <div className="card">
      <span className="badge badge-purple">Konsep 05 • Render List (.map)</span>
      <h2>Daftar Mahasiswa</h2>
      <div className="list-stack">
        {members.map((m) => (
          <StudentCard key={m.id} nama={m.nama} nim={m.nim} role={m.role} />
        ))}
      </div>
    </div>
  );
}

// 6. Gabungan
function CombinedDemo() {
  const [items, setItems] = useState([
    { id: 1, nama: 'Ani', nim: '10121001', role: 'Member' },
    { id: 2, nama: 'Budi', nim: '10121002', role: 'Member' },
  ]);
  const [nama, setNama] = useState('');
  const [nim, setNim] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    if (!nama.trim() || !nim.trim()) return;
    setItems([
      ...items,
      { id: Date.now(), nama: nama.trim(), nim: nim.trim(), role: 'Member' },
    ]);
    setNama('');
    setNim('');
  };

  return (
    <div className="card">
      <span className="badge badge-rose">Konsep 06 • Gabungan</span>
      <h2>Manajemen Daftar Mahasiswa</h2>
      <form onSubmit={handleAdd} className="form-grid">
        <input
          type="text"
          className="input"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          placeholder="Nama lengkap"
        />
        <input
          type="text"
          className="input"
          value={nim}
          onChange={(e) => setNim(e.target.value)}
          placeholder="NIM"
        />
        <button type="submit" className="btn btn-rose">+ Tambah</button>
      </form>
      <div className="list-stack">
        {items.map((item) => (
          <StudentCard key={item.id} nama={item.nama} nim={item.nim} role={item.role} />
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState('functional');

  const tabs = [
    { id: 'functional', label: '1. Component' },
    { id: 'props', label: '2. Props' },
    { id: 'state', label: '3. State' },
    { id: 'event', label: '4. Event' },
    { id: 'list', label: '5. Render List' },
    { id: 'gabungan', label: '6. Gabungan' },
  ];

  return (
    <div className="container">
      <header className="header">
        <div>
          <h1>Fundamental React JS</h1>
          <p className="subtitle">Praktikum Perancangan &amp; Pemrograman Web</p>
        </div>
        <span className="tech-pill">React + Vite</span>
      </header>

      <nav className="tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`tab ${activeTab === tab.id ? 'active' : ''}`}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <main>
        {activeTab === 'functional' && <FunctionalComponentDemo />}
        {activeTab === 'props' && <PropsDemo />}
        {activeTab === 'state' && <StateDemo />}
        {activeTab === 'event' && <EventDemo />}
        {activeTab === 'list' && <RenderListDemo />}
        {activeTab === 'gabungan' && <CombinedDemo />}
      </main>
    </div>
  );
}
