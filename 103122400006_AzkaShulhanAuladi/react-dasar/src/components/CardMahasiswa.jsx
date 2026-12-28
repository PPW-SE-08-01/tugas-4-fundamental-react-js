function CardMahasiswa({ nama, nim }) {
  return (
    <div
      style={{
        border: "1px solid #475569",
        borderRadius: "8px",
        padding: "12px 16px",
        marginBottom: "10px",
        backgroundColor: "#1e293b",
        color: "#f8fafc",
      }}
    >
      <h3 style={{ margin: "0 0 4px 0" }}>{nama}</h3>
      <p style={{ margin: 0, color: "#94a3b8" }}>NIM: {nim}</p>
    </div>
  );
}

export default CardMahasiswa;