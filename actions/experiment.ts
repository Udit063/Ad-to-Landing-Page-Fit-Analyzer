"use server";

import { generateExperimentBrief } from "@/lib/ai/experiment-brief";
import { toActionMessage } from "@/lib/errors";
import type { ActionResult, ExperimentBrief, Recommendation } from "@/types";

export async function experimentAction(
  recommendation: Recommendation,
  adText: string,
  pageSummary: string
): Promise<ActionResult<ExperimentBrief>> {
  try {
    const brief = await generateExperimentBrief(
      recommendation,
      adText,
      pageSummary
    );
    return { ok: true, data: brief };
  } catch (err) {
    return { ok: false, error: toActionMessage(err) };
  }
}
