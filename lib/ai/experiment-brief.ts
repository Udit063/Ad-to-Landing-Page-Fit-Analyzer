import { generateObject } from "ai";

import {
  experimentBriefSchema,
  type ExperimentBrief,
  type Recommendation,
} from "@/types";
import { assertApiKey, chatModel } from "./client";
import { EXPERIMENT_SYSTEM } from "./prompts";

export async function generateExperimentBrief(
  recommendation: Recommendation,
  adText: string,
  pageSummary: string
): Promise<ExperimentBrief> {
  assertApiKey();

  const prompt = `## TOP RECOMMENDATION
Title: ${recommendation.title}
Reason: ${recommendation.reason}
Impact: ${recommendation.impact} | Confidence: ${recommendation.confidence} | Effort: ${recommendation.effort}

## AD CONTEXT
${adText}

## PAGE FIT SUMMARY
${pageSummary}

Design a single focused experiment brief for this recommendation.`;

  const { object } = await generateObject({
    model: chatModel(),
    schema: experimentBriefSchema,
    schemaName: "ExperimentBrief",
    schemaDescription: "A focused A/B test brief for the top recommendation.",
    system: EXPERIMENT_SYSTEM,
    prompt,
    temperature: 0.3,
  });

  return object;
}
