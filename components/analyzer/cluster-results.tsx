import { Layers, LayoutTemplate } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { ClusterActionResult } from "@/types";

export function ClusterResults({ result }: { result: ClusterActionResult }) {
  const { clusters, ads } = result;

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Grouped {ads.length} ads into {clusters.length}{" "}
        {clusters.length === 1 ? "angle" : "angles"}.
      </p>

      {clusters.map((cluster, i) => (
        <Card key={i} className="rounded-3xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Layers className="size-5 text-primary" />
              {cluster.angle}
            </CardTitle>
            <p className="text-sm text-muted-foreground">{cluster.summary}</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Ads in this cluster
              </h4>
              <div className="space-y-2">
                {cluster.adIndices.map((idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border bg-muted/30 p-2.5 text-sm"
                  >
                    <span className="mr-2 font-medium text-primary">
                      #{idx + 1}
                    </span>
                    <span className="text-muted-foreground line-clamp-2">
                      {ads[idx] ?? "(ad not found)"}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            <div>
              <h4 className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                <LayoutTemplate className="size-3.5" />
                Recommended landing page sections
              </h4>
              <ol className="space-y-2">
                {cluster.recommendedSections.map((section, si) => (
                  <li key={si} className="rounded-xl border p-3 text-sm">
                    <div className="flex items-baseline gap-2">
                      <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                        {si + 1}
                      </span>
                      <span className="font-medium">{section.name}</span>
                    </div>
                    <p className="mt-1 pl-7 text-muted-foreground">
                      {section.purpose}
                    </p>
                    <p className="mt-1 pl-7 text-xs italic text-muted-foreground">
                      e.g. “{section.copyHint}”
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
