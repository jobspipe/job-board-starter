import { Briefcase } from "lucide-react";
import { siteConfig } from "@/lib/site";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-6">
        <a href="/" className="flex items-center gap-2 font-medium tracking-tight">
          <span className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Briefcase className="size-4" />
          </span>
          {siteConfig.name}
        </a>
        <a
          href={siteConfig.signupUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-8 items-center justify-center whitespace-nowrap rounded-full border border-white/[0.12] bg-secondary px-4 text-sm font-normal tracking-wide text-secondary-foreground shadow-[inset_0_1px_2px_rgba(255,255,255,0.25),0_1px_1px_rgba(16,24,40,0.08)] transition-all ease-out hover:bg-secondary/80 active:scale-95"
        >
          Get an API key
        </a>
      </div>
    </header>
  );
}
