import { Lightbulb } from "lucide-react";

import { LevelBadge } from "./level-badge";
import type { Recommendation } from "@/types";

export function RecommendationCard({
  rec,
  rank,
}: {
  rec: Recommendation;
  rank: number;
}) {
  return (
    <div className="rounded-2xl border bg-card p-4">
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
          {rank}
        </span>
        <div className="flex-1 space-y-2">
          <h4 className="flex items-center gap-1.5 font-semibold leading-tight">
            <Lightbulb className="size-4 shrink-0 text-amber-500" />
            {rec.title}
          </h4>
          <p className="text-sm text-muted-foreground">{rec.reason}</p>
          <div className="flex flex-wrap gap-2 pt-1">
            <LevelBadge label="Impact" level={rec.impact} />
            <LevelBadge label="Confidence" level={rec.confidence} />
            <LevelBadge label="Effort" level={rec.effort} invert />
          </div>
        </div>
      </div>
    </div>
  );
}
