import { useState } from "react";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

function FormNama() {
  const [nama, setNama] = useState("");

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Form Nama (Penanganan Event)</CardTitle>
        <CardDescription>
          Controlled component dengan event onChange secara real-time.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="space-y-1.5">
          <label
            htmlFor="nama"
            className="text-sm font-medium leading-none text-foreground"
          >
            Nama:
          </label>
          <Input
            id="nama"
            type="text"
            placeholder="Ketik nama Anda..."
            value={nama}
            onChange={(e) => setNama(e.target.value)}
          />
        </div>
        <p className="rounded-md bg-muted/60 px-3 py-2 text-sm font-medium text-foreground">
          Halo, <span className="text-primary">{nama || "Tamu"}</span>!
        </p>
      </CardContent>
    </Card>
  );
}

export default FormNama;
