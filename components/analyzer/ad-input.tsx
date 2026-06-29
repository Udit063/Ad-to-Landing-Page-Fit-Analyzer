"use client";

import * as React from "react";
import Image from "next/image";
import { ImagePlus, Type, Upload, X } from "lucide-react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface AdInputValue {
  mode: "text" | "image";
  text: string;
  file: File | null;
}

function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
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
  const replaceInputRef = React.useRef<HTMLInputElement>(null);

  const previewUrl = React.useMemo(
    () => (value.file ? URL.createObjectURL(value.file) : null),
    [value.file]
  );

  React.useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  function onFileSelected(file: File | null) {
    onChange({ ...value, file, mode: "image" });
  }

  return (
    <Tabs
      value={value.mode}
      onValueChange={(mode) =>
        onChange({ ...value, mode: mode as "text" | "image" })
      }
    >
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="text">
          <Type className="mr-1.5 size-4" />
          Paste copy
        </TabsTrigger>
        <TabsTrigger value="image">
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
          className="resize-y"
        />
      </TabsContent>

      <TabsContent value="image" className="mt-3">
        {previewUrl && value.file ? (
          <div className="overflow-hidden rounded-lg border border-border/80 bg-card shadow-sm">
            <div className="flex items-center gap-3 border-b border-border/60 bg-muted/25 px-3 py-2.5 sm:px-4">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary/15 text-primary">
                <ImagePlus className="size-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">
                  {value.file.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {formatFileSize(value.file.size)} · Ad screenshot
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  className="h-8"
                  onClick={() => replaceInputRef.current?.click()}
                >
                  <Upload className="size-3.5" />
                  Replace
                </Button>
                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  className="size-8 text-muted-foreground hover:text-destructive"
                  onClick={() => onChange({ ...value, file: null })}
                  aria-label="Remove image"
                >
                  <X className="size-4" />
                </Button>
              </div>
            </div>

            <div className="image-preview-canvas flex min-h-48 items-center justify-center p-4 sm:min-h-56 sm:p-6">
              <Image
                src={previewUrl}
                alt="Ad screenshot preview"
                width={1200}
                height={900}
                unoptimized
                className="max-h-72 w-auto max-w-full rounded-md border border-black/5 object-contain shadow-md"
              />
            </div>

            <input
              ref={replaceInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="sr-only"
              onChange={(e) => onFileSelected(e.target.files?.[0] ?? null)}
            />
          </div>
        ) : (
          <label
            htmlFor={`${idPrefix}-image`}
            className={cn(
              "group flex cursor-pointer flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-border/80 bg-muted/20 px-6 py-10 text-center transition-colors hover:border-primary/40 hover:bg-primary/5"
            )}
          >
            <span className="flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary/15">
              <ImagePlus className="size-5" />
            </span>
            <div className="space-y-1">
              <span className="block text-sm font-medium text-foreground">
                Click to upload an ad screenshot
              </span>
              <span className="block text-xs text-muted-foreground">
                PNG, JPG, or WebP up to 8MB
              </span>
            </div>
            <input
              id={`${idPrefix}-image`}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="sr-only"
              onChange={(e) => onFileSelected(e.target.files?.[0] ?? null)}
            />
          </label>
        )}
      </TabsContent>
    </Tabs>
  );
}

export const emptyAdInput: AdInputValue = { mode: "text", text: "", file: null };
