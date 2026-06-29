import { google } from "@ai-sdk/google";

export class MissingApiKeyError extends Error {
  constructor() {
    super(
      "Google AI API key is missing. Add GOOGLE_GENERATIVE_AI_API_KEY to your .env.local file (see README)."
    );
    this.name = "MissingApiKeyError";
  }
}

export const DEFAULT_MODEL = "gemini-2.5-flash";

const PLACEHOLDER_KEYS = new Set(["", "your-gemini-api-key", "AIza..."]);

export function assertApiKey(): void {
  const key = process.env.GOOGLE_GENERATIVE_AI_API_KEY?.trim() ?? "";
  if (PLACEHOLDER_KEYS.has(key)) {
    throw new MissingApiKeyError();
  }
}

export function chatModel() {
  return google(process.env.GOOGLE_MODEL?.trim() || DEFAULT_MODEL);
}
