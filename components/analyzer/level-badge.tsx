import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Level } from "@/types";

export function LevelBadge({
  label,
  level,
  invert = false,
}: {
  label: string;
  level: Level;
  invert?: boolean;
}) {
  const good =
    "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400";
  const mid =
    "border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400";
  const bad =
    "border-rose-500/30 bg-rose-500/10 text-rose-600 dark:text-rose-400";

  const tone =
    level === "Medium" ? mid : (level === "High") !== invert ? good : bad;

  return (
    <Badge variant="outline" className={cn("font-medium", tone)}>
      {label}: {level}
    </Badge>
  );
}
