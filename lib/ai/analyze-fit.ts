import { generateObject } from "ai";

import { analysisSchema, type Analysis } from "@/types";
import { assertApiKey, chatModel } from "./client";
import { ANALYSIS_SYSTEM, buildAnalysisPrompt } from "./prompts";

export async function analyzeFit(
  adText: string,
  pageContent: string,
  url: string
): Promise<Analysis> {
  assertApiKey();

  const { object } = await generateObject({
    model: chatModel(),
    schema: analysisSchema,
    schemaName: "AdToLandingPageFit",
    schemaDescription: "Message-match report between an ad and its landing page.",
    system: ANALYSIS_SYSTEM,
    prompt: buildAnalysisPrompt(adText, pageContent, url),
    temperature: 0.2,
  });

  return object;
}
