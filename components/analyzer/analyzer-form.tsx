"use client";

import * as React from "react";
import { Loader2, Sparkles } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { AdInput, emptyAdInput, type AdInputValue } from "./ad-input";
import { Results } from "./results";
import { ResultsSkeleton } from "./loading-skeleton";
import { analyzeAction } from "@/actions/analyze";
import type { AnalyzeResult } from "@/types";

export function AnalyzerForm() {
  const [ad, setAd] = React.useState<AdInputValue>(emptyAdInput);
  const [url, setUrl] = React.useState("");
  const [result, setResult] = React.useState<AnalyzeResult | null>(null);
  const [pending, startTransition] = React.useTransition();

  function hasAd() {
    return ad.mode === "image" ? !!ad.file : ad.text.trim().length > 0;
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!url.trim()) return toast.error("Enter a landing page URL.");
    if (!hasAd()) return toast.error("Add ad copy or upload an ad screenshot.");

    const formData = new FormData();
    formData.set("url", url);
    if (ad.mode === "image" && ad.file) {
      formData.set("image", ad.file);
    } else {
      formData.set("adText", ad.text);
    }

    startTransition(async () => {
      const res = await analyzeAction(formData);
      if (res.ok) {
        setResult(res.data);
      } else {
        toast.error(res.error);
      }
    });
  }

  return (
    <div className="space-y-6">
      <Card className="rounded-3xl">
        <CardContent className="pt-6">
          <form onSubmit={onSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label>Your ad</Label>
              <AdInput value={ad} onChange={setAd} idPrefix="single-ad" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="url">Landing page URL</Label>
              <Input
                id="url"
                type="url"
                inputMode="url"
                placeholder="https://www.notion.so"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
              />
            </div>

            <Button
              type="submit"
              disabled={pending}
              className="w-full rounded-full btn-gradient sm:w-auto"
            >
              {pending ? <Loader2 className="animate-spin" /> : <Sparkles />}
              {pending ? "Analyzing…" : "Analyze fit"}
            </Button>
          </form>
        </CardContent>
      </Card>

      {pending && <ResultsSkeleton />}
      {!pending && result && <Results result={result} />}
    </div>
  );
}
