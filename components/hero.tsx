import { Sparkles } from "lucide-react";
import { SearchBar } from "@/components/search-bar";
import type { Filters } from "@/lib/jobspipe";
import { siteConfig } from "@/lib/site";

export function Hero({ filters }: { filters: Filters }) {
  return (
    <section id="hero" className="relative w-full">
      <div className="relative flex w-full flex-col items-center px-6 pb-16 md:pb-20">
        <div className="absolute inset-0 -z-10 rounded-b-xl [background:radial-gradient(125%_125%_at_50%_10%,var(--background)_40%,var(--secondary)_100%)]" />
        <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center justify-center gap-7 pt-24 md:pt-28">
          <p className="flex min-h-8 items-center gap-2 rounded-full border border-border bg-accent px-3 py-1.5 text-center text-xs sm:text-sm">
            <Sparkles className="size-3.5 text-secondary" />
            30+ job sources, one normalized feed
          </p>
          <div className="flex flex-col items-center justify-center gap-4">
            <h1 className="text-balance text-center font-medium text-3xl text-primary tracking-tighter md:text-5xl lg:text-6xl">
              {siteConfig.tagline}
            </h1>
            <p className="max-w-xl text-balance text-center font-medium text-base text-muted-foreground leading-relaxed tracking-tight md:text-lg">
              {siteConfig.description}
            </p>
          </div>
          <div className="mt-2 w-full max-w-2xl">
            <SearchBar filters={filters} />
          </div>
        </div>
      </div>
    </section>
  );
}
