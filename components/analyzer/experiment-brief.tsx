"use client";

import * as React from "react";
import { FlaskConical, Loader2 } from "lucide-react";
import { toast } from "sonner";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { experimentAction } from "@/actions/experiment";
import type { ExperimentBrief, Recommendation } from "@/types";

export function ExperimentBriefCard({
  recommendation,
  adText,
  pageSummary,
}: {
  recommendation: Recommendation;
  adText: string;
  pageSummary: string;
}) {
  const [brief, setBrief] = React.useState<ExperimentBrief | null>(null);
  const [pending, startTransition] = React.useTransition();
  const requested = React.useRef(false);

  function handleOpen(value: unknown) {
    const isOpen = Array.isArray(value) && value.includes("brief");
    if (!isOpen || brief || requested.current) return;
    requested.current = true;
    startTransition(async () => {
      const result = await experimentAction(recommendation, adText, pageSummary);
      if (result.ok) {
        setBrief(result.data);
      } else {
        requested.current = false;
        toast.error(result.error);
      }
    });
  }

  return (
    <Card className="rounded-3xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <FlaskConical className="size-5 text-primary" />
          Experiment Brief
          <span className="text-sm font-normal text-muted-foreground">
            for the top recommendation
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Accordion multiple={false} onValueChange={handleOpen}>
          <AccordionItem value="brief" className="border-none">
            <AccordionTrigger className="text-left">
              {recommendation.title}
            </AccordionTrigger>
            <AccordionContent>
              {pending && (
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Loader2 className="size-4 animate-spin" />
                  Designing the experiment…
                </p>
              )}
              {brief && (
                <dl className="space-y-3 text-sm">
                  <Field term="Hypothesis" value={brief.hypothesis} />
                  <Field term="Why it matters" value={brief.whyItMatters} />
                  <Field term="Implementation" value={brief.implementation} />
                  <Field term="Success metric" value={brief.successMetric} />
                  <Field term="Expected outcome" value={brief.expectedOutcome} />
                </dl>
              )}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
    </Card>
  );
}

function Field({ term, value }: { term: string; value: string }) {
  return (
    <div className="rounded-xl border bg-muted/30 p-3">
      <dt className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        {term}
      </dt>
      <dd>{value}</dd>
    </div>
  );
}
