import { useState } from "react";
import { UserPlus } from "lucide-react";
import CardMahasiswa from "@/components/CardMahasiswa";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

function LatihanMahasiswa() {
  const [daftarMahasiswa, setDaftarMahasiswa] = useState([
    { id: 1, nama: "Ani", nim: "10121001" },
    { id: 2, nama: "Aradea Satria Permana", nim: "103122400014" },
  ]);
  const [namaBaru, setNamaBaru] = useState("");
  const [nimBaru, setNimBaru] = useState("");

  function tambahMahasiswa(e) {
    e.preventDefault();
    if (!namaBaru.trim() || !nimBaru.trim()) return;

    const mahasiswaBaru = {
      id: Date.now(),
      nama: namaBaru.trim(),
      nim: nimBaru.trim(),
    };
    setDaftarMahasiswa([...daftarMahasiswa, mahasiswaBaru]);
    setNamaBaru("");
    setNimBaru("");
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">
          Daftar Mahasiswa Dinamis (Gabungan State, Event, Props &amp; Render List)
        </CardTitle>
        <CardDescription>
          Latihan penutup Modul 6: tambahkan mahasiswa baru secara langsung ke
          dalam daftar kartu.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <form
          onSubmit={tambahMahasiswa}
          className="flex flex-col gap-3 sm:flex-row"
        >
          <Input
            placeholder="Nama"
            value={namaBaru}
            onChange={(e) => setNamaBaru(e.target.value)}
            aria-label="Nama Mahasiswa"
          />
          <Input
            placeholder="NIM"
            value={nimBaru}
            onChange={(e) => setNimBaru(e.target.value)}
            aria-label="NIM Mahasiswa"
          />
          <Button type="submit" className="sm:w-auto">
            <UserPlus className="size-4" />
            Tambah
          </Button>
        </form>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {daftarMahasiswa.map((mhs) => (
            <CardMahasiswa key={mhs.id} nama={mhs.nama} nim={mhs.nim} />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default LatihanMahasiswa;
