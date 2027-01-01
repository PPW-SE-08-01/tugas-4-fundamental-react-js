import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function Sapaan() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Selamat Datang di Praktikum React</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          Ini adalah component pertama kita.
        </p>
      </CardContent>
    </Card>
  );
}

export default Sapaan;
