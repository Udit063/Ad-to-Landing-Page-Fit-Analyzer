"use client";

import { Layers, Target } from "lucide-react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AnalyzerForm } from "./analyzer-form";
import { MultiAdForm } from "./multi-ad-form";

export function AnalyzerTabs() {
  return (
    <Tabs defaultValue="analyze" className="w-full">
      <TabsList className="mx-auto grid h-11 w-full max-w-md grid-cols-2 rounded-full p-1">
        <TabsTrigger value="analyze" className="rounded-full">
          <Target className="mr-1.5 size-4" />
          Analyze Fit
        </TabsTrigger>
        <TabsTrigger value="cluster" className="rounded-full">
          <Layers className="mr-1.5 size-4" />
          Cluster Ads
        </TabsTrigger>
      </TabsList>

      <TabsContent value="analyze" className="mt-6">
        <AnalyzerForm />
      </TabsContent>
      <TabsContent value="cluster" className="mt-6">
        <MultiAdForm />
      </TabsContent>
    </Tabs>
  );
}
