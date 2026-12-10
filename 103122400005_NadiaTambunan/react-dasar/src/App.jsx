import { useState } from "react";
import Sapaan from "./components/Sapaan";
import CardMahasiswa from "./components/CardMahasiswa";
import Counter from "./components/Counter";
import FormNama from "./components/FormNama";
import DaftarMahasiswa from "./components/DaftarMahasiswa";
import "./App.css";

const TABS = [
  { id: "semua", label: "Semua Materi" },
  { id: "component", label: "1. Component" },
  { id: "props", label: "2. Props" },
  { id: "state", label: "3. State" },
  { id: "event", label: "4. Event" },
  { id: "list", label: "5. Render List" },
  { id: "gabungan", label: "6. Gabungan" },
];

function App() {
  const [activeTab, setActiveTab] = useState("semua");

  // Latihan Gabungan: State + Event + Render List
  const [daftarMahasiswa, setDaftarMahasiswa] = useState([
    { id: 1, nama: "Nadia Tambunan", nim: "103122400005" },
    { id: 2, nama: "Ani", nim: "10121001" },
  ]);
  const [namaBaru, setNamaBaru] = useState("");
  const [nimBaru, setNimBaru] = useState("");

  function tambahMahasiswa(e) {
    e.preventDefault();
    const namaTrim = namaBaru.trim();
    const nimTrim = nimBaru.trim();
    if (!namaTrim || !nimTrim) return;

    const mahasiswaBaru = {
      id: Date.now(),
      nama: namaTrim,
      nim: nimTrim,
    };
    setDaftarMahasiswa([...daftarMahasiswa, mahasiswaBaru]);
    setNamaBaru("");
    setNimBaru("");
  }

  const showSection = (id) => activeTab === "semua" || activeTab === id;

  return (
    <div className="app-shell">
      <header className="app-header">
        <span className="badge">Modul 6 • Fundamental React JS</span>
        <h1>Praktikum Pemrograman Web</h1>
        <p className="subtitle">
          Nadia Tambunan • NIM: <code>103122400005</code>
        </p>

        <nav className="tab-bar" aria-label="Navigasi Materi">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`tab-btn ${activeTab === tab.id ? "active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="content-stack">
        {showSection("component") && (
          <section className="section-card">
            <div className="section-header">
              <span className="step-pill">Materi 1</span>
              <h2>Functional Component (Sapaan.jsx)</h2>
            </div>
            <Sapaan />
          </section>
        )}

        {showSection("props") && (
          <section className="section-card">
            <div className="section-header">
              <span className="step-pill">Materi 2</span>
              <h2>Props (CardMahasiswa.jsx)</h2>
            </div>
            <div className="card-grid">
              <CardMahasiswa nama="Nadia Tambunan" nim="103122400005" />
              <CardMahasiswa nama="Ani" nim="10121001" />
              <CardMahasiswa nama="Budi" nim="10121002" />
            </div>
          </section>
        )}

        {showSection("state") && (
          <section className="section-card">
            <div className="section-header">
              <span className="step-pill">Materi 3</span>
              <h2>State dengan useState (Counter.jsx)</h2>
            </div>
            <Counter />
          </section>
        )}

        {showSection("event") && (
          <section className="section-card">
            <div className="section-header">
              <span className="step-pill">Materi 4</span>
              <h2>Penanganan Event (FormNama.jsx)</h2>
            </div>
            <FormNama />
          </section>
        )}

        {showSection("list") && (
          <section className="section-card">
            <div className="section-header">
              <span className="step-pill">Materi 5</span>
              <h2>Render List dengan .map() (DaftarMahasiswa.jsx)</h2>
            </div>
            <DaftarMahasiswa />
          </section>
        )}

        {showSection("gabungan") && (
          <section className="section-card">
            <div className="section-header">
              <span className="step-pill">Materi 6</span>
              <h2>Gabungan State, Event, &amp; Render List (Tambah Mahasiswa)</h2>
            </div>

            <form className="student-form" onSubmit={tambahMahasiswa}>
              <input
                type="text"
                placeholder="Nama"
                value={namaBaru}
                onChange={(e) => setNamaBaru(e.target.value)}
              />
              <input
                type="text"
                placeholder="NIM"
                value={nimBaru}
                onChange={(e) => setNimBaru(e.target.value)}
              />
              <button type="submit">Tambah</button>
            </form>

            <div className="card-grid">
              {daftarMahasiswa.map((mhs) => (
                <CardMahasiswa key={mhs.id} nama={mhs.nama} nim={mhs.nim} />
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
