import { useState } from "react";

function FormNama() {
  const [nama, setNama] = useState("");

  return (
    <div className="form-box">
      <label htmlFor="nama-input">Nama:</label>
      <input
        id="nama-input"
        type="text"
        placeholder="Masukkan nama..."
        value={nama}
        onChange={(e) => setNama(e.target.value)}
      />
      <p className="greeting-output">Halo, {nama || "Tamu"}!</p>
    </div>
  );
}

export default FormNama;
