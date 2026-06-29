import { Globe, Sparkles } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { PageSource } from "@/types";
import { ScoreRing } from "./score-ring";

export function SummaryCard({
  score,
  summary,
  personaMatch,
  pageUrl,
  source,
}: {
  score: number;
  summary: string;
  personaMatch: string;
  pageUrl: string;
  source: PageSource;
}) {
  return (
    <Card className="overflow-hidden rounded-3xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Sparkles className="size-5 text-primary" />
          Overall Match
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
        <ScoreRing score={score} className="shrink-0" />
        <div className="space-y-3">
          <p className="text-sm leading-relaxed text-muted-foreground">{summary}</p>
          <div className="rounded-xl border bg-muted/40 p-3 text-sm">
            <span className="font-medium text-foreground">Persona: </span>
            <span className="text-muted-foreground">{personaMatch}</span>
          </div>
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Globe className="size-3.5" />
            <span className="truncate">{pageUrl}</span>
            <span className="ml-1 rounded bg-muted px-1.5 py-0.5">
              read via {source}
            </span>
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
