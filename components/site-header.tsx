import Link from "next/link";
import { Target } from "lucide-react";

import { ThemeToggle } from "@/components/theme/theme-toggle";

export function SiteHeader() {
  return (
    <div className="sticky top-4 z-40 w-full px-4">
      <header className="mx-auto flex h-14 max-w-3xl items-center justify-between rounded-full border border-border/70 bg-card/70 px-3 pl-5 shadow-lg shadow-primary/5 backdrop-blur-md">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <span className="flex size-7 items-center justify-center rounded-full btn-gradient">
            <Target className="size-4" />
          </span>
          <span className="tracking-tight">Ad-to-Landing Fit</span>
        </Link>
        <ThemeToggle />
      </header>
    </div>
  );
}
