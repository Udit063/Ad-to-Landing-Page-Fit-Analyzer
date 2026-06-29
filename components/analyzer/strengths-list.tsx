import { Check } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Strength } from "@/types";

export function StrengthsList({ strengths }: { strengths: Strength[] }) {
  if (strengths.length === 0) return null;

  return (
    <Card className="rounded-3xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base text-emerald-600 dark:text-emerald-400">
          <Check className="size-5" />
          Strengths
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {strengths.map((s, i) => (
          <div
            key={i}
            className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-3"
          >
            <p className="flex items-start gap-2 text-sm font-medium">
              <Check className="mt-0.5 size-4 shrink-0 text-emerald-500" />
              {s.point}
            </p>
            <p className="mt-1.5 pl-6 text-xs italic text-muted-foreground">
              “{s.evidence}”
            </p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
