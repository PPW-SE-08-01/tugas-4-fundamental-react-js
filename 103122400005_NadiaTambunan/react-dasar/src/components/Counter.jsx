import { useState } from "react";

function Counter() {
  const [jumlah, setJumlah] = useState(0);

  return (
    <div className="counter-box">
      <p className="counter-value">
        Jumlah klik: <span>{jumlah}</span>
      </p>
      <div className="button-group">
        <button type="button" onClick={() => setJumlah(jumlah + 1)}>
          Tambah
        </button>
        <button
          type="button"
          className="btn-secondary"
          onClick={() => setJumlah(0)}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default Counter;
