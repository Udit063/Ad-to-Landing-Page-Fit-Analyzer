import { z } from "zod";

export const experimentBriefSchema = z.object({
  hypothesis: z.string().describe("If we change X, then Y will improve."),
  whyItMatters: z.string().describe("The reasoning and expected mechanism."),
  implementation: z.string().describe("Concrete steps to ship the experiment."),
  successMetric: z.string().describe("The single primary metric to watch."),
  expectedOutcome: z
    .string()
    .describe("A realistic, evidence-grounded expected result."),
});
export type ExperimentBrief = z.infer<typeof experimentBriefSchema>;
