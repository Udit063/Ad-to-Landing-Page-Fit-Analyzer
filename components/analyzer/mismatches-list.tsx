import { AlertTriangle, ArrowRight } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LevelBadge } from "./level-badge";
import type { Mismatch } from "@/types";

export function MismatchesList({ mismatches }: { mismatches: Mismatch[] }) {
  return (
    <Card className="rounded-3xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base text-rose-600 dark:text-rose-400">
          <AlertTriangle className="size-5" />
          Mismatches
          <span className="text-sm font-normal text-muted-foreground">
            ({mismatches.length})
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {mismatches.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No significant mismatches found — the page closely tracks the ad.
          </p>
        ) : (
          mismatches.map((m, i) => (
            <div
              key={i}
              className="rounded-2xl border border-rose-500/20 bg-rose-500/5 p-3"
            >
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <span className="rounded bg-rose-500/15 px-2 py-0.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                  {m.category}
                </span>
                <LevelBadge label="Severity" level={m.severity} invert />
              </div>
              <div className="grid gap-2 text-sm sm:grid-cols-[1fr_auto_1fr] sm:items-center">
                <p>
                  <span className="text-xs uppercase text-muted-foreground">
                    Ad
                  </span>
                  <br />
                  {m.adClaim}
                </p>
                <ArrowRight className="hidden size-4 text-muted-foreground sm:block" />
                <p>
                  <span className="text-xs uppercase text-muted-foreground">
                    Page
                  </span>
                  <br />
                  {m.pageReality}
                </p>
              </div>
              <p className="mt-2 border-t pt-2 text-xs italic text-muted-foreground">
                Evidence: “{m.evidence}”
              </p>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
