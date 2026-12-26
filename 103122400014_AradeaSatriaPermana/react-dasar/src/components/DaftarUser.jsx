import { useState, useEffect } from "react";
import axios from "axios";
import {
  AlertCircle,
  Building2,
  Globe,
  Loader2,
  Mail,
  MapPin,
  Phone,
  RefreshCw,
  Search,
  Users,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const API_URL = "https://jsonplaceholder.typicode.com/users";

function getInitialQuery() {
  if (typeof window === "undefined") return "";
  return new URLSearchParams(window.location.search).get("q") ?? "";
}

function DaftarUser() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState(getInitialQuery);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function ambilData() {
      try {
        const response = await axios.get(API_URL);
        if (!cancelled) {
          setUsers(response.data);
          setError(null);
        }
      } catch {
        if (!cancelled) {
          setError(
            "Gagal memuat data pengguna dari JSONPlaceholder. Silakan coba lagi."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    ambilData();

    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  function handleMuatUlang() {
    setLoading(true);
    setError(null);
    setReloadKey((prev) => prev + 1);
  }

  const keyword = searchQuery.trim().toLowerCase();
  const filteredUsers = users.filter((user) => {
    if (!keyword) return true;
    return (
      user.name.toLowerCase().includes(keyword) ||
      user.username.toLowerCase().includes(keyword) ||
      user.email.toLowerCase().includes(keyword) ||
      user.phone.toLowerCase().includes(keyword) ||
      user.website.toLowerCase().includes(keyword) ||
      (user.address?.city ?? "").toLowerCase().includes(keyword) ||
      (user.company?.name ?? "").toLowerCase().includes(keyword)
    );
  });

  return (
    <Card>
      <CardHeader className="border-b">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Users className="size-5 text-primary" />
              <CardTitle className="text-xl">
                Daftar Pengguna JSONPlaceholder
              </CardTitle>
            </div>
            <CardDescription>
              Pengambilan data API menggunakan Axios, useEffect, dan useState
              dengan tampilan tabel shadcn/ui serta pencarian client-side.
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="px-2.5 py-1 text-xs">
              {loading
                ? "Memuat..."
                : `${filteredUsers.length} / ${users.length} pengguna`}
            </Badge>
            <Button
              variant="outline"
              size="sm"
              onClick={handleMuatUlang}
              disabled={loading}
            >
              <RefreshCw
                className={`size-4 ${loading ? "animate-spin" : ""}`}
              />
              Muat Ulang
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Cari pengguna berdasarkan nama, username, email, kota, atau perusahaan..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 pr-9"
            aria-label="Cari pengguna"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-sm p-0.5 text-muted-foreground hover:bg-accent hover:text-foreground cursor-pointer"
              aria-label="Hapus pencarian"
            >
              <X className="size-4" />
            </button>
          )}
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed py-14 text-center">
            <Loader2 className="size-7 animate-spin text-primary" />
            <p className="text-sm font-medium text-muted-foreground">
              Memuat data pengguna dari JSONPlaceholder...
            </p>
          </div>
        ) : error ? (
          <div
            role="alert"
            className="flex flex-col items-center justify-center gap-3 rounded-lg border border-destructive/30 bg-destructive/5 px-6 py-10 text-center"
          >
            <AlertCircle className="size-7 text-destructive" />
            <p className="text-sm font-medium text-destructive">{error}</p>
            <Button variant="outline" size="sm" onClick={handleMuatUlang}>
              <RefreshCw className="size-4" />
              Coba Lagi
            </Button>
          </div>
        ) : (
          <div className="rounded-lg border">
            <Table>
              <TableCaption className="pb-4">
                Sumber data: jsonplaceholder.typicode.com/users (filter
                client-side aktif)
              </TableCaption>
              <TableHeader>
                <TableRow className="bg-muted/40 hover:bg-muted/40">
                  <TableHead className="w-14 text-center">ID</TableHead>
                  <TableHead>Nama &amp; Username</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Kota</TableHead>
                  <TableHead>Perusahaan</TableHead>
                  <TableHead>Kontak &amp; Website</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="py-12 text-center">
                      <div className="flex flex-col items-center gap-2">
                        <p className="text-sm text-muted-foreground">
                          Tidak ada pengguna yang cocok dengan kata kunci{" "}
                          <span className="font-semibold text-foreground">
                            &ldquo;{searchQuery}&rdquo;
                          </span>
                          .
                        </p>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSearchQuery("")}
                        >
                          Reset Pencarian
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredUsers.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell className="text-center font-mono text-xs text-muted-foreground">
                        #{user.id}
                      </TableCell>
                      <TableCell>
                        <div className="font-medium text-foreground">
                          {user.name}
                        </div>
                        <Badge
                          variant="secondary"
                          className="mt-1 font-mono text-[11px]"
                        >
                          @{user.username}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1.5 text-sm">
                          <Mail className="size-3.5 shrink-0 text-muted-foreground" />
                          <span>{user.email}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1.5 text-sm">
                          <MapPin className="size-3.5 shrink-0 text-muted-foreground" />
                          <span>{user.address?.city}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1.5 text-sm font-medium">
                          <Building2 className="size-3.5 shrink-0 text-muted-foreground" />
                          <span>{user.company?.name}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1 text-xs text-muted-foreground">
                          <div className="flex items-center gap-1.5">
                            <Phone className="size-3 shrink-0" />
                            <span>{user.phone}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Globe className="size-3 shrink-0" />
                            <span>{user.website}</span>
                          </div>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default DaftarUser;
