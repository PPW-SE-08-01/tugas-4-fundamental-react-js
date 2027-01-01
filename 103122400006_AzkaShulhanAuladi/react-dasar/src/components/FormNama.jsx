import { useState } from "react";

function FormNama() {
  const [nama, setNama] = useState("");

  return (
    <div style={{ marginBottom: "16px" }}>
      <input
        type="text"
        placeholder="Ketik nama kamu..."
        value={nama}
        onChange={(e) => setNama(e.target.value)}
        style={{ padding: "6px 10px", marginBottom: "8px" }}
      />
      <p>Halo, {nama ? nama : "Pengunjung"}!</p>
    </div>
  );
}

export default FormNama;