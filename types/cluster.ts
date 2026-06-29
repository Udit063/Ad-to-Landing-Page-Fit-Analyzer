import { z } from "zod";

export const suggestedSectionSchema = z.object({
  name: z.string().describe("Landing page section name, e.g. 'Hero'."),
  purpose: z.string().describe("What this section must accomplish."),
  copyHint: z.string().describe("A sample headline or copy direction."),
});
export type SuggestedSection = z.infer<typeof suggestedSectionSchema>;

export const clusterSchema = z.object({
  angle: z.string().describe("The shared marketing angle for this cluster."),
  summary: z.string().describe("What unites these ads."),
  adIndices: z
    .array(z.number().int())
    .describe("Zero-based indices of the ads in this cluster."),
  recommendedSections: z
    .array(suggestedSectionSchema)
    .describe("Tailored landing page sections for this angle."),
});
export type Cluster = z.infer<typeof clusterSchema>;

export const clusterResultSchema = z.object({
  clusters: z.array(clusterSchema),
});
export type ClusterResult = z.infer<typeof clusterResultSchema>;

export interface ClusterActionResult extends ClusterResult {
  ads: string[];
}
