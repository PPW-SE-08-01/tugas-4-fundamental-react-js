const dataAwal = [
  { id: 1, nama: "Muhammad Rasyid Ridho", nim: "103122400018" },
  { id: 2, nama: "Andi Pratama", nim: "103122400001" },
  { id: 3, nama: "Siti Rahma", nim: "103122400002" },
];

function DaftarMahasiswa({ mahasiswa = dataAwal, onHapus }) {
  if (mahasiswa.length === 0) {
    return <p className="empty">Belum ada data mahasiswa.</p>;
  }

  return (
    <ul className="list">
      {mahasiswa.map((mhs) => (
        <li key={mhs.id} className="list-item">
          <div>
            <p className="list-title">{mhs.nama}</p>
            <p className="list-meta">{mhs.nim}</p>
          </div>
          {onHapus && (
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => onHapus(mhs.id)}
            >
              Hapus
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}

export default DaftarMahasiswa;
