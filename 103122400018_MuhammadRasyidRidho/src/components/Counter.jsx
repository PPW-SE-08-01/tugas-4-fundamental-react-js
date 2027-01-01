import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="card card-outline">
      <div className="counter-display">
        <span className="counter-value">{count}</span>
        <span className="muted">nilai hitungan saat ini</span>
      </div>
      <div className="counter-actions">
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => setCount(count + 1)}
        >
          Tambah (+1)
        </button>
        <button
          type="button"
          className="btn btn-outline"
          onClick={() => setCount(count - 1)}
        >
          Kurang (-1)
        </button>
        <button
          type="button"
          className="btn btn-outline"
          onClick={() => setCount(0)}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default Counter;
