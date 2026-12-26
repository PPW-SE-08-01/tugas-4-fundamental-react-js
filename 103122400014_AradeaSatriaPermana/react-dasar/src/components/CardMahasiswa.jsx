import { UserRound } from "lucide-react";

function CardMahasiswa({ nama, nim }) {
  return (
    <div className="flex items-center gap-3 rounded-lg border bg-card p-4 shadow-xs transition-colors hover:bg-muted/40">
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
        <UserRound className="size-5" />
      </div>
      <div className="min-w-0">
        <h3 className="truncate font-semibold text-foreground">{nama}</h3>
        <p className="text-sm text-muted-foreground">NIM: {nim}</p>
      </div>
    </div>
  );
}

export default CardMahasiswa;
