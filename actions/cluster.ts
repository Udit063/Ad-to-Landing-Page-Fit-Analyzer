"use server";

import { clusterAds } from "@/lib/ai/cluster-ads";
import { extractAdTextFromImage } from "@/lib/ai/extract-ad-image";
import { assertApiKey } from "@/lib/ai/client";
import { toActionMessage } from "@/lib/errors";
import type { ActionResult, ClusterActionResult } from "@/types";

const MAX_IMAGE_BYTES = 8 * 1024 * 1024;

export async function clusterAction(
  formData: FormData
): Promise<ActionResult<ClusterActionResult>> {
  try {
    assertApiKey();

    const count = Number(formData.get("count") ?? 0);
    const url = String(formData.get("url") ?? "").trim() || undefined;

    const ads: string[] = [];
    for (let i = 0; i < count; i++) {
      const text = String(formData.get(`text_${i}`) ?? "").trim();
      const image = formData.get(`image_${i}`);

      if (image instanceof File && image.size > 0) {
        if (image.size > MAX_IMAGE_BYTES) {
          return { ok: false, error: `Ad ${i + 1} image is too large (max 8MB).` };
        }
        const bytes = new Uint8Array(await image.arrayBuffer());
        ads.push(await extractAdTextFromImage(bytes, image.type || "image/png"));
      } else if (text) {
        ads.push(text);
      }
    }

    if (ads.length < 2) {
      return { ok: false, error: "Add at least 2 ads to cluster by angle." };
    }

    const result = await clusterAds(ads, url);
    return { ok: true, data: { ...result, ads } };
  } catch (err) {
    return { ok: false, error: toActionMessage(err) };
  }
}
