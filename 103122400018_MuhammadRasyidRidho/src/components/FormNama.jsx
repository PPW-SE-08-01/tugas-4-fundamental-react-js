import { useState } from "react";

function FormNama() {
  const [nama, setNama] = useState("");

  return (
    <div className="card card-outline form">
      <div className="field">
        <label className="label" htmlFor="input-nama">
          Ketik Nama Anda
        </label>
        <input
          id="input-nama"
          className="input"
          type="text"
          placeholder="Contoh: Muhammad Rasyid Ridho"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
        />
      </div>

      <div className="preview-box">
        <p className="eyebrow">Output Real-Time</p>
        <p className="preview-text">
          Halo, {nama.trim() ? nama : "..."}
        </p>
      </div>
    </div>
  );
}

export default FormNama;
