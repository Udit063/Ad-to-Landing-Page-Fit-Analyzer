export const LEVELS = ["High", "Medium", "Low"] as const;
export type Level = (typeof LEVELS)[number];

export const FIT_CATEGORIES = [
  "Persona",
  "Offer",
  "Product Framing",
  "Proof",
  "Objections",
  "Above-the-Fold Continuity",
  "CTA",
  "Messaging",
] as const;
export type FitCategory = (typeof FIT_CATEGORIES)[number];

export type PageSource = "firecrawl" | "jina";

export type ActionResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };
