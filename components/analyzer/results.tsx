import { SummaryCard } from "./summary-card";
import { StrengthsList } from "./strengths-list";
import { MismatchesList } from "./mismatches-list";
import { RecommendationsList } from "./recommendations-list";
import { ExperimentBriefCard } from "./experiment-brief";
import { sortRecommendations } from "@/lib/recommendations";
import type { AnalyzeResult } from "@/types";

export function Results({ result }: { result: AnalyzeResult }) {
  const { analysis, adText, pageUrl, source } = result;
  const topRecommendation = sortRecommendations(analysis.recommendations)[0];

  return (
    <div className="space-y-4">
      <SummaryCard
        score={analysis.score}
        summary={analysis.summary}
        personaMatch={analysis.personaMatch}
        pageUrl={pageUrl}
        source={source}
      />

      <div className="grid gap-4 md:grid-cols-2">
        <StrengthsList strengths={analysis.strengths} />
        <MismatchesList mismatches={analysis.mismatches} />
      </div>

      {analysis.recommendations.length > 0 && (
        <RecommendationsList recommendations={analysis.recommendations} />
      )}

      {topRecommendation && (
        <ExperimentBriefCard
          recommendation={topRecommendation}
          adText={adText}
          pageSummary={analysis.summary}
        />
      )}
    </div>
  );
}
