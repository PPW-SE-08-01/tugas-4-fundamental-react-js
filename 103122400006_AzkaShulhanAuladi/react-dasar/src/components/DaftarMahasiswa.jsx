import CardMahasiswa from "./CardMahasiswa";

function DaftarMahasiswa({ list }) {
  return (
    <div>
      {list.map((mhs) => (
        <CardMahasiswa key={mhs.nim} nama={mhs.nama} nim={mhs.nim} />
      ))}
    </div>
  );
}

export default DaftarMahasiswa;