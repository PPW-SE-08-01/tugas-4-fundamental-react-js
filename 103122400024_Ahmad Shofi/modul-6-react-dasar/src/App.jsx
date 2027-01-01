import { useState } from "react";
import Sapaan from "./components/Sapaan";
import CardMahasiswa from "./components/CardMahasiswa";
import Counter from "./components/Counter";
import FormNama from "./components/FormNama";

function App() {
  const [daftarMahasiswa, setDaftarMahasiswa] = useState([
    { id: 1, nama: "Ani", nim: "10121001" },
  ]);
  const [namaBaru, setNamaBaru] = useState("");
  const [nimBaru, setNimBaru] = useState("");

  function tambahMahasiswa(e) {
    if (e) e.preventDefault();

    const nama = namaBaru.trim();
    const nim = nimBaru.trim();
    if (!nama || !nim) return;

    const id =
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

    setDaftarMahasiswa((prev) => [...prev, { id, nama, nim }]);
    setNamaBaru("");
    setNimBaru("");
  }

  return (
    <main className="App">
      <Sapaan />

      <hr />

      <section className="panel-grid" aria-label="Latihan State dan Form">
        <div className="panel">
          <Counter />
        </div>
        <div className="panel">
          <FormNama />
        </div>
      </section>

      <hr />

      <section aria-label="Daftar Mahasiswa">
        <h2>Daftar Mahasiswa</h2>

        <form className="form-row" onSubmit={tambahMahasiswa}>
          <input
            type="text"
            placeholder="Nama"
            aria-label="Nama mahasiswa"
            value={namaBaru}
            onChange={(e) => setNamaBaru(e.target.value)}
          />
          <input
            type="text"
            placeholder="NIM"
            aria-label="NIM mahasiswa"
            value={nimBaru}
            onChange={(e) => setNimBaru(e.target.value)}
          />
          <button type="submit">Tambah</button>
        </form>

        <div className="mahasiswa-list">
          {daftarMahasiswa.map((mhs) => (
            <CardMahasiswa key={mhs.id} nama={mhs.nama} nim={mhs.nim} />
          ))}
        </div>
      </section>
    </main>
  );
}

export default App;