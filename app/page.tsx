import { AnalyzerTabs } from "@/components/analyzer/analyzer-tabs";

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-12 sm:py-20">
      <section className="mx-auto mb-12 max-w-2xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/70 px-3.5 py-1.5 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur-sm">
          <span className="size-2 rounded-full bg-emerald-500" />
          AI message-match analysis
        </span>
        <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-6xl">
          Ad-to-landing page,{" "}
          <span className="text-gradient">perfectly aligned.</span>
        </h1>
        <p className="mt-5 text-balance text-base text-muted-foreground sm:text-lg">
          See whether your landing page actually delivers on your ad promise.
          Paste your ad, drop in the URL, and get a precise mismatch report.
        </p>
      </section>

      <AnalyzerTabs />
    </div>
  );
}
