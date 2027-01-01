import { useState } from "react";
import { BookOpen, Table2 } from "lucide-react";
import CardMahasiswa from "@/components/CardMahasiswa";
import Counter from "@/components/Counter";
import DaftarMahasiswa from "@/components/DaftarMahasiswa";
import DaftarUser from "@/components/DaftarUser";
import FormNama from "@/components/FormNama";
import LatihanMahasiswa from "@/components/LatihanMahasiswa";
import Sapaan from "@/components/Sapaan";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

function getInitialTab() {
  if (typeof window === "undefined") return "tugas4";
  const params = new URLSearchParams(window.location.search);
  const tab = params.get("tab");
  return tab === "modul6" ? "modul6" : "tugas4";
}

function App() {
  const [activeTab, setActiveTab] = useState(getInitialTab);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <Badge>Praktikum PPW</Badge>
              <Badge variant="outline">Tugas 4 &amp; Modul 6</Badge>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              Fundamental React JS &amp; Konsumsi API
            </h1>
            <p className="text-sm text-muted-foreground">
              Aradea Satria Permana &bull; NIM 103122400014
            </p>
          </div>

          <nav
            aria-label="Navigasi Materi"
            className="flex flex-wrap items-center gap-2"
          >
            <Button
              variant={activeTab === "tugas4" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTab("tugas4")}
            >
              <Table2 className="size-4" />
              Tugas 4: Tabel Users
            </Button>
            <Button
              variant={activeTab === "modul6" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTab("modul6")}
            >
              <BookOpen className="size-4" />
              Modul 6: React Dasar
            </Button>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        {activeTab === "tugas4" ? (
          <section aria-label="Tugas 4 Data Pengguna">
            <DaftarUser />
          </section>
        ) : (
          <section
            aria-label="Materi Modul 6 Fundamental React JS"
            className="space-y-6"
          >
            <div className="space-y-2">
              <Badge variant="secondary">6.3 Functional Component</Badge>
              <Sapaan />
            </div>

            <div className="space-y-2">
              <Badge variant="secondary">6.4 Props</Badge>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">
                    Card Mahasiswa (Props)
                  </CardTitle>
                  <CardDescription>
                    Pengiriman data nama dan nim dari parent component ke child
                    component melalui props.
                  </CardDescription>
                </CardHeader>
                <CardContent className="grid gap-3 sm:grid-cols-2">
                  <CardMahasiswa nama="Ani" nim="10121001" />
                  <CardMahasiswa nama="Budi" nim="10121002" />
                </CardContent>
              </Card>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <Badge variant="secondary">6.5 State (useState)</Badge>
                <Counter />
              </div>

              <div className="space-y-2">
                <Badge variant="secondary">6.5.1 Penanganan Event</Badge>
                <FormNama />
              </div>
            </div>

            <div className="space-y-2">
              <Badge variant="secondary">6.6 Render List (.map &amp; key)</Badge>
              <DaftarMahasiswa />
            </div>

            <div className="space-y-2">
              <Badge variant="secondary">
                6.7 Gabungan Component, Props, State &amp; Render List
              </Badge>
              <LatihanMahasiswa />
            </div>
          </section>
        )}
      </main>

      <footer className="border-t bg-card/50 py-4 text-center text-xs text-muted-foreground">
        Praktikum Perancangan dan Pemrograman Web &mdash; S1 Rekayasa Perangkat
        Lunak, Telkom University
      </footer>
    </div>
  );
}

export default App;
