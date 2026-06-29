import type { PageSource } from "@/types";

export class PageFetchError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "PageFetchError";
  }
}

const MAX_CHARS = 12_000;
const FETCH_TIMEOUT_MS = 25_000;

export interface FetchedPage {
  url: string;
  content: string;
  source: PageSource;
}

export function normalizeUrl(input: string): string {
  const trimmed = input.trim();
  const withScheme = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;
  try {
    const u = new URL(withScheme);
    if (u.protocol !== "http:" && u.protocol !== "https:") {
      throw new Error("bad protocol");
    }
    return u.toString();
  } catch {
    throw new PageFetchError(`"${input}" is not a valid URL.`);
  }
}

function truncate(text: string): string {
  const clean = text.replace(/\n{3,}/g, "\n\n").trim();
  return clean.length > MAX_CHARS
    ? `${clean.slice(0, MAX_CHARS)}\n\n…[content truncated]`
    : clean;
}

async function withTimeout(input: RequestInfo, init?: RequestInit) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    return await fetch(input, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function fetchViaFirecrawl(url: string, apiKey: string): Promise<string> {
  const res = await withTimeout("https://api.firecrawl.dev/v1/scrape", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({ url, formats: ["markdown"], onlyMainContent: true }),
  });

  if (!res.ok) {
    throw new PageFetchError(
      `Firecrawl could not read the page (status ${res.status}).`
    );
  }

  const json = (await res.json()) as {
    success?: boolean;
    data?: { markdown?: string };
  };
  const markdown = json.data?.markdown;
  if (!markdown) {
    throw new PageFetchError("Firecrawl returned no readable content.");
  }
  return markdown;
}

async function fetchViaJina(url: string): Promise<string> {
  const res = await withTimeout(`https://r.jina.ai/${url}`, {
    headers: {
      Accept: "text/plain",
      "X-Return-Format": "markdown",
    },
  });

  if (!res.ok) {
    throw new PageFetchError(
      `Could not read the landing page (status ${res.status}). Check the URL and try again.`
    );
  }

  const text = await res.text();
  if (!text.trim()) {
    throw new PageFetchError("The landing page returned no readable content.");
  }
  return text;
}

export async function fetchPageContent(rawUrl: string): Promise<FetchedPage> {
  const url = normalizeUrl(rawUrl);
  const firecrawlKey = process.env.FIRECRAWL_API_KEY?.trim();

  try {
    if (firecrawlKey && firecrawlKey !== "fc-...") {
      const markdown = await fetchViaFirecrawl(url, firecrawlKey);
      return { url, content: truncate(markdown), source: "firecrawl" };
    }
    const markdown = await fetchViaJina(url);
    return { url, content: truncate(markdown), source: "jina" };
  } catch (err) {
    if (err instanceof PageFetchError) throw err;
    if (err instanceof Error && err.name === "AbortError") {
      throw new PageFetchError("Timed out fetching the landing page.");
    }
    throw new PageFetchError("Unexpected error fetching the landing page.");
  }
}
