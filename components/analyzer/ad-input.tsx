"use client";

import * as React from "react";
import Image from "next/image";
import { ImagePlus, Type, X } from "lucide-react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface AdInputValue {
  mode: "text" | "image";
  text: string;
  file: File | null;
}

export function AdInput({
  value,
  onChange,
  idPrefix,
  textPlaceholder = "Paste your ad headline, body copy, and call-to-action…",
  rows = 6,
}: {
  value: AdInputValue;
  onChange: (next: AdInputValue) => void;
  idPrefix: string;
  textPlaceholder?: string;
  rows?: number;
}) {
  const previewUrl = React.useMemo(
    () => (value.file ? URL.createObjectURL(value.file) : null),
    [value.file]
  );

  React.useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  return (
    <Tabs
      value={value.mode}
      onValueChange={(mode) =>
        onChange({ ...value, mode: mode as "text" | "image" })
      }
    >
      <TabsList className="grid w-full grid-cols-2 rounded-full p-1">
        <TabsTrigger value="text" className="rounded-full">
          <Type className="mr-1.5 size-4" />
          Paste copy
        </TabsTrigger>
        <TabsTrigger value="image" className="rounded-full">
          <ImagePlus className="mr-1.5 size-4" />
          Upload image
        </TabsTrigger>
      </TabsList>

      <TabsContent value="text" className="mt-3">
        <Textarea
          id={`${idPrefix}-text`}
          value={value.text}
          onChange={(e) => onChange({ ...value, text: e.target.value })}
          placeholder={textPlaceholder}
          rows={rows}
          className="resize-y rounded-2xl"
        />
      </TabsContent>

      <TabsContent value="image" className="mt-3">
        {previewUrl ? (
          <div className="relative overflow-hidden rounded-2xl border">
            <Image
              src={previewUrl}
              alt="Ad screenshot preview"
              width={800}
              height={600}
              unoptimized
              className="max-h-64 w-full bg-muted/30 object-contain"
            />
            <Button
              type="button"
              size="icon"
              variant="secondary"
              className="absolute right-2 top-2 size-7 rounded-full"
              onClick={() => onChange({ ...value, file: null })}
              aria-label="Remove image"
            >
              <X className="size-4" />
            </Button>
          </div>
        ) : (
          <label
            htmlFor={`${idPrefix}-image`}
            className={cn(
              "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-dashed p-8 text-center text-sm text-muted-foreground transition-colors hover:bg-muted/40"
            )}
          >
            <ImagePlus className="size-6" />
            <span>Click to upload an ad screenshot</span>
            <span className="text-xs">PNG, JPG, or WebP up to 8MB</span>
            <input
              id={`${idPrefix}-image`}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="sr-only"
              onChange={(e) =>
                onChange({ ...value, file: e.target.files?.[0] ?? null })
              }
            />
          </label>
        )}
      </TabsContent>
    </Tabs>
  );
}

export const emptyAdInput: AdInputValue = { mode: "text", text: "", file: null };
