import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ marginBottom: "16px" }}>
      <h2>Counter: {count}</h2>
      <button onClick={() => setCount(count + 1)} style={{ marginRight: "8px" }}>
        Tambah
      </button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

export default Counter;