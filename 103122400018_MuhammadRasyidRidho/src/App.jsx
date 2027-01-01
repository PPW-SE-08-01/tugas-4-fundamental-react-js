import { useState } from "react";
import Sapaan from "./components/Sapaan.jsx";
import CardMahasiswa from "./components/CardMahasiswa.jsx";
import Counter from "./components/Counter.jsx";
import FormNama from "./components/FormNama.jsx";
import DaftarMahasiswa from "./components/DaftarMahasiswa.jsx";

const MENU = [
  { id: "component", label: "Component" },
  { id: "props", label: "Props" },
  { id: "state", label: "State" },
  { id: "event", label: "Event" },
  { id: "list", label: "Render List" },
  { id: "gabungan", label: "Gabungan" },
];

const INITIAL_STUDENTS = [
  { id: 1, nama: "Muhammad Rasyid Ridho", nim: "103122400018" },
  { id: 2, nama: "Budi Santoso", nim: "103122400099" },
];

function App() {
  const [view, setView] = useState("component");
  const [menuOpen, setMenuOpen] = useState(false);

  // State untuk bagian Gabungan (State, Event, & Render List)
  const [daftar, setDaftar] = useState(INITIAL_STUDENTS);
  const [namaBaru, setNamaBaru] = useState("");
  const [nimBaru, setNimBaru] = useState("");

  function handleNav(id) {
    setView(id);
    setMenuOpen(false);
  }

  function handleTambah(e) {
    e.preventDefault();
    const nama = namaBaru.trim();
    const nim = nimBaru.trim();
    if (!nama || !nim) return;

    setDaftar((prev) => [{ id: Date.now(), nama, nim }, ...prev]);
    setNamaBaru("");
    setNimBaru("");
  }

  function handleHapus(id) {
    setDaftar((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <>
      <header className="mobile-header">
        <span className="mobile-title">Fundamental React JS</span>
        <button
          type="button"
          className="menu-btn"
          aria-label="Menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          &#9776;
        </button>
      </header>

      {menuOpen && (
        <div
          className="overlay"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside className={`sidebar ${menuOpen ? "open" : ""}`}>
        <div className="brand">
          <div>
            <p className="brand-name">Muhammad Rasyid</p>
            <p className="brand-nim">103122400018</p>
          </div>
        </div>

        <nav className="nav" aria-label="Materi React JS">
          <p className="nav-label">Materi</p>
          {MENU.map((item) => (
            <button
              key={item.id}
              type="button"
              className="nav-link"
              aria-current={view === item.id ? "page" : undefined}
              onClick={() => handleNav(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      <main className="main">
        <div className="container">
          <header className="page-header">
            <p className="eyebrow">Tugas 4</p>
            <h1>Fundamental React JS</h1>
          </header>

          {view === "component" && (
            <section>
              <h2>Functional Component</h2>
              <p className="section-desc">
                Membuat komponen fungsional sederhana di{" "}
                <code>Sapaan.jsx</code> dan menampilkannya di dalam{" "}
                <code>App.jsx</code>.
              </p>
              <Sapaan />
            </section>
          )}

          {view === "props" && (
            <section>
              <h2>Props</h2>
              <p className="section-desc">
                Mengirim data <code>nama</code>, <code>nim</code>, dan{" "}
                <code>jurusan</code> dari induk ke komponen{" "}
                <code>CardMahasiswa.jsx</code>.
              </p>
              <div className="grid">
                <CardMahasiswa
                  nama="Muhammad Rasyid Ridho"
                  nim="103122400018"
                  jurusan="Software Engineering"
                />
                <CardMahasiswa
                  nama="Raka Pratama"
                  nim="103122400045"
                  jurusan="Software Engineering"
                />
                <CardMahasiswa
                  nama="Nadia Putri"
                  nim="103122400052"
                  jurusan="Software Engineering"
                />
              </div>
            </section>
          )}

          {view === "state" && (
            <section>
              <h2>State</h2>
              <p className="section-desc">
                Mengelola nilai hitungan dinamis menggunakan hook{" "}
                <code>useState</code> pada <code>Counter.jsx</code>.
              </p>
              <Counter />
            </section>
          )}

          {view === "event" && (
            <section>
              <h2>Penanganan Event</h2>
              <p className="section-desc">
                Menangkap perubahan input pengguna secara real-time dengan event{" "}
                <code>onChange</code> di <code>FormNama.jsx</code>.
              </p>
              <FormNama />
            </section>
          )}

          {view === "list" && (
            <section>
              <h2>Render List</h2>
              <p className="section-desc">
                Menampilkan array data mahasiswa secara dinamis menggunakan{" "}
                <code>.map()</code> pada <code>DaftarMahasiswa.jsx</code>.
              </p>
              <div className="card card-outline">
                <DaftarMahasiswa />
              </div>
            </section>
          )}

          {view === "gabungan" && (
            <section>
              <h2>Gabungan — State, Event, &amp; Render List</h2>
              <p className="section-desc">
                Menambahkan dan menghapus data mahasiswa secara interaktif
                dengan menggabungkan <code>useState</code>, form event{" "}
                <code>onSubmit</code>, dan rendering list.
              </p>

              <div className="stack">
                <form className="card card-outline form" onSubmit={handleTambah}>
                  <div className="form-row">
                    <div className="field">
                      <label className="label" htmlFor="gabungan-nama">
                        Nama
                      </label>
                      <input
                        id="gabungan-nama"
                        className="input"
                        type="text"
                        placeholder="Masukkan nama"
                        value={namaBaru}
                        onChange={(e) => setNamaBaru(e.target.value)}
                        required
                      />
                    </div>
                    <div className="field">
                      <label className="label" htmlFor="gabungan-nim">
                        NIM
                      </label>
                      <input
                        id="gabungan-nim"
                        className="input"
                        type="text"
                        placeholder="Masukkan NIM"
                        value={nimBaru}
                        onChange={(e) => setNimBaru(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  <button type="submit" className="btn btn-primary">
                    Tambah Mahasiswa
                  </button>
                </form>

                <div className="card">
                  <div className="row-between">
                    <h3>Daftar Mahasiswa</h3>
                    <span className="muted">{daftar.length} data</span>
                  </div>
                  <DaftarMahasiswa mahasiswa={daftar} onHapus={handleHapus} />
                </div>
              </div>
            </section>
          )}
        </div>
      </main>
    </>
  );
}

export default App;
