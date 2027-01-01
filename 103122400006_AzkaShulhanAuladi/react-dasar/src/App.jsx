import { useState } from "react";
import Sapaan from "./components/Sapaan";
import Counter from "./components/Counter";
import FormNama from "./components/FormNama";
import DaftarMahasiswa from "./components/DaftarMahasiswa";

function App() {
  const [mahasiswa, setMahasiswa] = useState([
    { nama: "Azka Shulhan Auladi", nim: "103122400006" },
    { nama: "Budi Santoso", nim: "103122400099" },
  ]);
  const [namaInput, setNamaInput] = useState("");
  const [nimInput, setNimInput] = useState("");

  const handleTambah = (e) => {
    e.preventDefault();
    if (!namaInput.trim() || !nimInput.trim()) return;

    setMahasiswa([
      ...mahasiswa,
      { nama: namaInput.trim(), nim: nimInput.trim() },
    ]);
    setNamaInput("");
    setNimInput("");
  };

  return (
    <div style={{ maxWidth: "600px", margin: "24px auto", padding: "0 16px" }}>
      <Sapaan />
      <hr />
      <Counter />
      <hr />
      <FormNama />
      <hr />

      <h2>Daftar Mahasiswa</h2>
      <form onSubmit={handleTambah} style={{ marginBottom: "16px" }}>
        <input
          type="text"
          placeholder="Nama Mahasiswa"
          value={namaInput}
          onChange={(e) => setNamaInput(e.target.value)}
          style={{ padding: "6px 10px", marginRight: "8px" }}
        />
        <input
          type="text"
          placeholder="NIM"
          value={nimInput}
          onChange={(e) => setNimInput(e.target.value)}
          style={{ padding: "6px 10px", marginRight: "8px" }}
        />
        <button type="submit">Tambah</button>
      </form>

      <DaftarMahasiswa list={mahasiswa} />
    </div>
  );
}

export default App;