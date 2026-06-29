import { MissingApiKeyError } from "@/lib/ai/client";
import { PageFetchError } from "@/lib/scrape/fetch-page";

export function toActionMessage(err: unknown): string {
  if (err instanceof MissingApiKeyError || err instanceof PageFetchError) {
    return err.message;
  }
  console.error("[action error]", err);
  if (
    err instanceof Error &&
    /api key|401|403|unauthor|quota|insufficient|permission/i.test(err.message)
  ) {
    return "The AI provider rejected the request. Check that your GOOGLE_GENERATIVE_AI_API_KEY is valid.";
  }
  return "Something went wrong. Please try again.";
}
