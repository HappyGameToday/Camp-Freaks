import { Badge } from "@/components/ui/badge";
import type { DangerLevel } from "@prisma/client";

const STYLES: Record<DangerLevel, string> = {
  SAFE: "bg-chart-1/15 text-chart-1 border-chart-1/30",
  CAUTION: "bg-chart-2/15 text-chart-2 border-chart-2/40",
  DANGER: "bg-destructive/10 text-destructive border-destructive/30",
  DEADLY: "bg-destructive/20 text-destructive border-destructive/50 font-semibold",
};

export function DangerBadge({ level }: { level: DangerLevel }) {
  return (
    <Badge variant="outline" className={STYLES[level]}>
      {level}
    </Badge>
  );
}
