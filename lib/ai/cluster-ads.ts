import { generateObject } from "ai";

import { clusterResultSchema, type ClusterResult } from "@/types";
import { assertApiKey, chatModel } from "./client";
import { CLUSTER_SYSTEM } from "./prompts";

export async function clusterAds(
  ads: string[],
  url?: string
): Promise<ClusterResult> {
  assertApiKey();

  const adList = ads.map((ad, i) => `### Ad ${i}\n${ad}`).join("\n\n");

  const prompt = `${url ? `Target landing page URL: ${url}\n\n` : ""}## ADVERTISEMENTS
${adList}

Group these ${ads.length} ads by marketing angle and recommend tailored landing page sections for each cluster.`;

  const { object } = await generateObject({
    model: chatModel(),
    schema: clusterResultSchema,
    schemaName: "AdAngleClusters",
    schemaDescription: "Ads grouped by angle with tailored landing page sections.",
    system: CLUSTER_SYSTEM,
    prompt,
    temperature: 0.3,
  });

  return object;
}
