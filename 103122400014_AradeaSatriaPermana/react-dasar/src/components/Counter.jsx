import { useState } from "react";
import { RotateCcw, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

function Counter() {
  const [jumlah, setJumlah] = useState(0);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Counter (useState)</CardTitle>
        <CardDescription>
          Pengelolaan state internal komponen menggunakan Hook useState.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-base font-medium">
          Jumlah klik:{" "}
          <span className="inline-flex min-w-8 items-center justify-center rounded-md bg-primary/10 px-2.5 py-0.5 font-mono font-bold text-primary">
            {jumlah}
          </span>
        </p>
        <div className="flex items-center gap-2">
          <Button onClick={() => setJumlah(jumlah + 1)}>
            <Plus className="size-4" />
            Tambah
          </Button>
          <Button variant="outline" onClick={() => setJumlah(0)}>
            <RotateCcw className="size-4" />
            Reset
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default Counter;
