import { z } from "zod";

import { FIT_CATEGORIES, LEVELS, type PageSource } from "./common";

export const recommendationSchema = z.object({
  title: z.string().describe("Short, action-oriented recommendation title."),
  reason: z
    .string()
    .describe("Why this matters, referencing the specific gap it closes."),
  impact: z.enum(LEVELS).describe("Expected lift on conversion if implemented."),
  confidence: z
    .enum(LEVELS)
    .describe("How confident you are, given only the evidence provided."),
  effort: z.enum(LEVELS).describe("Implementation effort required."),
});
export type Recommendation = z.infer<typeof recommendationSchema>;

export const strengthSchema = z.object({
  point: z.string().describe("A concrete way the page reinforces the ad."),
  evidence: z
    .string()
    .describe("Exact phrase or element quoted from the landing page."),
});
export type Strength = z.infer<typeof strengthSchema>;

export const mismatchSchema = z.object({
  category: z.enum(FIT_CATEGORIES).describe("Which fit dimension is broken."),
  adClaim: z.string().describe("What the ad promises or implies."),
  pageReality: z
    .string()
    .describe("What the landing page actually says or does instead."),
  evidence: z
    .string()
    .describe("Exact phrase quoted from the page that proves the mismatch."),
  severity: z.enum(LEVELS).describe("How damaging this gap is to conversion."),
});
export type Mismatch = z.infer<typeof mismatchSchema>;

export const analysisSchema = z.object({
  score: z
    .number()
    .int()
    .describe("Overall message-match score, an integer from 0 to 100."),
  summary: z
    .string()
    .describe("One paragraph explaining the overall ad-to-page fit."),
  personaMatch: z
    .string()
    .describe("Who the ad targets vs who the page speaks to."),
  strengths: z.array(strengthSchema).describe("What the page does well."),
  mismatches: z
    .array(mismatchSchema)
    .describe("Gaps between the ad promise and page experience."),
  recommendations: z
    .array(recommendationSchema)
    .describe("Prioritized fixes, most impactful first."),
});
export type Analysis = z.infer<typeof analysisSchema>;

export interface AnalyzeResult {
  analysis: Analysis;
  adText: string;
  pageUrl: string;
  source: PageSource;
}
