import type { Recommendation } from "@/types";

const RANK: Record<string, number> = { High: 3, Medium: 2, Low: 1 };

export function sortRecommendations(recs: Recommendation[]): Recommendation[] {
  return [...recs].sort((a, b) => {
    const byImpact = RANK[b.impact] - RANK[a.impact];
    if (byImpact !== 0) return byImpact;
    const byConfidence = RANK[b.confidence] - RANK[a.confidence];
    if (byConfidence !== 0) return byConfidence;
    return RANK[a.effort] - RANK[b.effort];
  });
}
