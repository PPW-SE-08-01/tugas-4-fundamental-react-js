import CardMahasiswa from "@/components/CardMahasiswa";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

function DaftarMahasiswa() {
  const mahasiswa = [
    { id: 1, nama: "Ani", nim: "10121001" },
    { id: 2, nama: "Budi", nim: "10121002" },
    { id: 3, nama: "Citra", nim: "10121003" },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Daftar Mahasiswa (Render List)</CardTitle>
        <CardDescription>
          Menampilkan data array secara berulang menggunakan .map() dan key unik.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3 sm:grid-cols-3">
          {mahasiswa.map((mhs) => (
            <CardMahasiswa key={mhs.id} nama={mhs.nama} nim={mhs.nim} />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default DaftarMahasiswa;
