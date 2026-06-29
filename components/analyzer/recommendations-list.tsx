import { ListChecks } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RecommendationCard } from "./recommendation-card";
import { sortRecommendations } from "@/lib/recommendations";
import type { Recommendation } from "@/types";

export function RecommendationsList({
  recommendations,
}: {
  recommendations: Recommendation[];
}) {
  const sorted = sortRecommendations(recommendations);

  return (
    <Card className="rounded-3xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <ListChecks className="size-5 text-primary" />
          Recommendations
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {sorted.map((rec, i) => (
          <RecommendationCard key={i} rec={rec} rank={i + 1} />
        ))}
      </CardContent>
    </Card>
  );
}
