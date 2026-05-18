import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function StatusBadge({ status }: { status: string }) {
  const tone =
    status === "new"
      ? "border-amber-300/40 bg-amber-300/15 text-amber-100"
      : "border-emerald-300/40 bg-emerald-300/15 text-emerald-100";

  return <Badge className={cn("capitalize", tone)}>{status}</Badge>;
}
