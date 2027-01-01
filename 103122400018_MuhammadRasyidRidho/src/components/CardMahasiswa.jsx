function CardMahasiswa({ nama, nim, jurusan = "Software Engineering" }) {
  return (
    <article className="card mhs-card">
      <div className="mhs-header">
        <span className="mhs-badge">Mahasiswa</span>
      </div>
      <h3 className="mhs-name">{nama}</h3>
      <p className="mhs-nim">{nim}</p>
      <p className="muted">{jurusan}</p>
    </article>
  );
}

export default CardMahasiswa;
