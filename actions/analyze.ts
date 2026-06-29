"use server";

import { analyzeFit } from "@/lib/ai/analyze-fit";
import { extractAdTextFromImage } from "@/lib/ai/extract-ad-image";
import { assertApiKey } from "@/lib/ai/client";
import { fetchPageContent } from "@/lib/scrape/fetch-page";
import { toActionMessage } from "@/lib/errors";
import type { ActionResult, AnalyzeResult } from "@/types";

const MAX_IMAGE_BYTES = 8 * 1024 * 1024;

export async function analyzeAction(
  formData: FormData
): Promise<ActionResult<AnalyzeResult>> {
  try {
    assertApiKey();

    const url = String(formData.get("url") ?? "").trim();
    if (!url) {
      return { ok: false, error: "Please enter a landing page URL." };
    }

    let adText = String(formData.get("adText") ?? "").trim();
    const image = formData.get("image");

    if (image instanceof File && image.size > 0) {
      if (image.size > MAX_IMAGE_BYTES) {
        return { ok: false, error: "Image is too large (max 8MB)." };
      }
      const bytes = new Uint8Array(await image.arrayBuffer());
      adText = await extractAdTextFromImage(bytes, image.type || "image/png");
    }

    if (!adText) {
      return {
        ok: false,
        error: "Add your ad copy or upload an ad screenshot first.",
      };
    }

    const page = await fetchPageContent(url);
    const analysis = await analyzeFit(adText, page.content, page.url);

    return {
      ok: true,
      data: { analysis, adText, pageUrl: page.url, source: page.source },
    };
  } catch (err) {
    return { ok: false, error: toActionMessage(err) };
  }
}
