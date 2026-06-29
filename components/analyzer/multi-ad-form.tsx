"use client";

import * as React from "react";
import { Layers, Loader2, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { AdInput, emptyAdInput, type AdInputValue } from "./ad-input";
import { ClusterResults } from "./cluster-results";
import { ResultsSkeleton } from "./loading-skeleton";
import { clusterAction } from "@/actions/cluster";
import type { ClusterActionResult } from "@/types";

const MIN_ADS = 2;

export function MultiAdForm() {
  const [ads, setAds] = React.useState<AdInputValue[]>([
    { ...emptyAdInput },
    { ...emptyAdInput },
  ]);
  const [url, setUrl] = React.useState("");
  const [result, setResult] = React.useState<ClusterActionResult | null>(null);
  const [pending, startTransition] = React.useTransition();

  function updateAd(index: number, next: AdInputValue) {
    setAds((prev) => prev.map((a, i) => (i === index ? next : a)));
  }

  function addAd() {
    setAds((prev) => [...prev, { ...emptyAdInput }]);
  }

  function removeAd(index: number) {
    setAds((prev) => prev.filter((_, i) => i !== index));
  }

  function filledCount() {
    return ads.filter((a) => (a.mode === "image" ? !!a.file : a.text.trim()))
      .length;
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (filledCount() < MIN_ADS) {
      return toast.error(`Add at least ${MIN_ADS} ads to cluster by angle.`);
    }

    const formData = new FormData();
    formData.set("count", String(ads.length));
    if (url.trim()) formData.set("url", url);
    ads.forEach((ad, i) => {
      if (ad.mode === "image" && ad.file) {
        formData.set(`image_${i}`, ad.file);
      } else {
        formData.set(`text_${i}`, ad.text);
      }
    });

    startTransition(async () => {
      const res = await clusterAction(formData);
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
            <div className="space-y-4">
              {ads.map((ad, i) => (
                <div key={i} className="rounded-2xl border p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <Label>Ad {i + 1}</Label>
                    {ads.length > MIN_ADS && (
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        className="rounded-full text-muted-foreground"
                        onClick={() => removeAd(i)}
                      >
                        <Trash2 className="size-4" />
                        Remove
                      </Button>
                    )}
                  </div>
                  <AdInput
                    value={ad}
                    onChange={(next) => updateAd(i, next)}
                    idPrefix={`cluster-ad-${i}`}
                    rows={4}
                  />
                </div>
              ))}

              <Button
                type="button"
                variant="outline"
                className="rounded-full"
                onClick={addAd}
              >
                <Plus />
                Add another ad
              </Button>
            </div>

            <div className="space-y-2">
              <Label htmlFor="cluster-url">Landing page URL (optional)</Label>
              <Input
                id="cluster-url"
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
              {pending ? <Loader2 className="animate-spin" /> : <Layers />}
              {pending ? "Clustering…" : "Cluster by angle"}
            </Button>
          </form>
        </CardContent>
      </Card>

      {pending && <ResultsSkeleton />}
      {!pending && result && <ClusterResults result={result} />}
    </div>
  );
}
