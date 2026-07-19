import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="w-full border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-8 text-sm text-muted-foreground sm:flex-row md:px-10">
        <span>
          {siteConfig.name} - a{" "}
          <a
            href="https://github.com/jobspipe/job-board-starter"
            className="text-secondary underline underline-offset-2"
            target="_blank"
            rel="noopener noreferrer"
          >
            job board starter
          </a>
        </span>
        <span>
          Job data by{" "}
          <a
            href={siteConfig.poweredByUrl}
            className="text-secondary underline underline-offset-2"
            target="_blank"
            rel="noopener noreferrer"
          >
            JobsPipe
          </a>
        </span>
      </div>
    </footer>
  );
}
