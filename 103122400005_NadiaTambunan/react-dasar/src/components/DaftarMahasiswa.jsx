import CardMahasiswa from "./CardMahasiswa";

function DaftarMahasiswa() {
  const mahasiswa = [
    { id: 1, nama: "Nadia Tambunan", nim: "103122400005" },
    { id: 2, nama: "Ani", nim: "10121001" },
    { id: 3, nama: "Budi", nim: "10121002" },
    { id: 4, nama: "Citra", nim: "10121003" },
  ];

  return (
    <div className="card-grid">
      {mahasiswa.map((mhs) => (
        <CardMahasiswa key={mhs.id} nama={mhs.nama} nim={mhs.nim} />
      ))}
    </div>
  );
}

export default DaftarMahasiswa;
