# Ad-to-Landing Page Fit Analyzer

> See whether your landing page actually delivers on your ad promise.

A production-quality, AI-powered tool for marketers and CRO teams. Paste your ad
copy (or upload a screenshot) and a landing page URL, and get a precise
**message-match report**: an overall fit score, what works, where the ad and
page disconnect (persona, offer, product framing, proof, objections,
above-the-fold continuity, CTA), and prioritized recommendations — every point
backed by quoted evidence from the page.

**Bonus:** cluster multiple ads by marketing angle and get tailored landing page
section suggestions for each angle.

---

## Features

- **Two inputs, one verdict** — paste ad copy *or* upload an ad screenshot (text
  is transcribed via Gemini vision), plus the landing page URL.
- **Overall match score** rendered as a circular progress ring.
- **Strengths & mismatches** as evidence-backed cards (ad claim → page reality).
- **Prioritized recommendations**, sorted high-impact / high-confidence /
  low-effort first, each with Impact · Confidence · Effort badges.
- **Experiment Brief** — generate a runnable A/B test brief for the top
  recommendation (hypothesis, why it matters, implementation, success metric,
  expected outcome), lazy-loaded inside an accordion.
- **Multi-ad clustering** — group several ads by angle and get tailored
  landing-page section recommendations per cluster.
- Polished, responsive UI with **dark mode**, skeleton loaders, and graceful
  error handling throughout.

---

## Tech Stack

| Layer        | Choice                                            |
| ------------ | ------------------------------------------------- |
| Framework    | Next.js 16 (App Router) + React 19                |
| Language     | TypeScript                                        |
| Styling      | Tailwind CSS v4 + shadcn/ui + Lucide icons        |
| AI           | Vercel AI SDK (`ai`) + `@ai-sdk/google` (Gemini)  |
| Page extract | Firecrawl (primary) · Jina AI Reader (fallback)   |
| Validation   | Zod (also drives structured AI output)            |
| Forms        | React Hook Form + controlled inputs               |

No database required.

---

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
cp .env.example .env.local
#   then edit .env.local and add your GOOGLE_GENERATIVE_AI_API_KEY

# 3. Run the dev server
npm run dev
```

Open <http://localhost:3000>.

> Until a real `GOOGLE_GENERATIVE_AI_API_KEY` is set, the UI runs fine but any
> analysis returns a friendly "add your key" message instead of crashing.

---

## Environment Variables

| Variable                       | Required | Description                                                                      |
| ------------------------------ | -------- | -------------------------------------------------------------------------------- |
| `GOOGLE_GENERATIVE_AI_API_KEY` | ✅ Yes   | Used for analysis **and** image OCR. Free tier, no card.                         |
| `GOOGLE_MODEL`                 | No       | Override the model (default `gemini-2.5-flash`). Must be vision-capable.         |
| `FIRECRAWL_API_KEY`            | No       | Enables Firecrawl extraction. Omit to use the free Jina Reader fallback.         |

### How to get the keys

- **Google AI / Gemini** (required): go to
  [aistudio.google.com/apikey](https://aistudio.google.com/apikey) → **Create API
  key** → copy it into `.env.local`. The free tier needs **no credit card**. The
  default model `gemini-2.5-flash` is vision-capable, so the same key powers both
  the analysis and screenshot transcription.
- **Firecrawl** (optional): sign up at
  [firecrawl.dev](https://www.firecrawl.dev) → **Dashboard → API Keys**. If you
  don't add one, the app silently falls back to **Jina AI Reader**
  (`https://r.jina.ai/<url>`), which is free and needs no key.

---

## How the AI works

All AI logic is isolated under [`lib/ai/`](lib/ai) and invoked exclusively from
server actions in [`actions/`](actions), so keys never reach the browser.

1. **Ad text resolution** — if a screenshot was uploaded,
   [`extract-ad-image.ts`](lib/ai/extract-ad-image.ts) sends the image to Gemini
   vision and transcribes the ad text verbatim.
2. **Page extraction** — [`fetch-page.ts`](lib/scrape/fetch-page.ts) fetches and
   cleans the landing page (see below).
3. **Fit analysis** — [`analyze-fit.ts`](lib/ai/analyze-fit.ts) calls the model
   with `generateObject`, constrained to a Zod schema. Because the output is
   schema-validated, the UI always receives well-formed data (or a handled
   error) — never half-parsed JSON.
4. **Experiment brief / clustering** — separate `generateObject` calls with
   their own schemas.

### Prompt design

System prompts live in [`lib/ai/prompts.ts`](lib/ai/prompts.ts). The analysis
prompt positions the model as a **senior CRO consultant** and enforces strict
anti-hallucination rules:

- Use **only** the supplied ad and page content.
- **Never** invent features, prices, testimonials, or facts.
- **Every** strength and mismatch must quote **exact evidence** from the page
  (the schema has a dedicated `evidence` field to make this non-optional).
- Missing sections are reported as mismatches rather than guessed at.

Schemas in [`types/analysis.ts`](types/analysis.ts) use `.describe()` on every
field, which the AI SDK forwards to the model as guidance — keeping output
precise and consistent. Temperature is kept low (0.2) for analysis.

---

## How webpage extraction works

[`lib/scrape/fetch-page.ts`](lib/scrape/fetch-page.ts):

1. Normalizes the input into a valid `http(s)` URL.
2. If `FIRECRAWL_API_KEY` is set → **Firecrawl** `/v1/scrape` with
   `onlyMainContent`, returning clean markdown.
3. Otherwise → **Jina AI Reader** (`https://r.jina.ai/<url>`), free and keyless.
4. Markdown is de-noised and truncated (~12k chars) so the model sees the most
   important, above-the-fold content first.

Both paths have timeouts and surface friendly errors (bad URL, timeout,
unreadable page).

---

## Project structure

```text
app/                 # routes, layout, global styles
  page.tsx           # homepage (hero + analyzer tabs)
  layout.tsx         # theme provider, header, toaster
actions/             # server actions ("use server") — analyze, cluster, experiment
lib/
  ai/                # AI client, prompts, and one module per AI task
  scrape/            # landing page extraction (Firecrawl → Jina)
  errors.ts          # safe error → user message mapping
  recommendations.ts # impact/confidence/effort sorting
types/               # Zod schemas + inferred types (single source of truth)
components/
  ui/                # shadcn/ui primitives
  theme/             # dark-mode provider + toggle
  analyzer/          # all feature components (forms, results, cards)
```

---

## Screenshots

> *Add screenshots / a short demo GIF here.*
>
> - `docs/home.png` — homepage with the analyzer form
> - `docs/report.png` — a completed fit report (score, strengths, mismatches)
> - `docs/clusters.png` — multi-ad clustering view

---

## Future improvements

- Persist analysis history (currently stateless, no DB).
- Capture a screenshot of the page and score **visual** above-the-fold continuity.
- Per-ad fit scoring within each cluster.
- Export reports to PDF / shareable links.
- Authentication and team workspaces.
- Direct integration with A/B testing tools to launch the experiment brief.
- Adopt the Next.js 16 `use cache` model to cache repeated page fetches.

---

## Scripts

```bash
npm run dev     # start the dev server
npm run build   # production build
npm run start   # run the production build
npm run lint    # lint
```
