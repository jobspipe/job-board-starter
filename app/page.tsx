import { Info, TriangleAlert } from "lucide-react";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { JobCard } from "@/components/job-card";
import { Navbar } from "@/components/navbar";
import { type Filters, isLive, searchJobs } from "@/lib/jobspipe";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-dynamic";

type SearchParams = { [k: string]: string | string[] | undefined };

function one(v: string | string[] | undefined): string | undefined {
  return Array.isArray(v) ? v[0] : v;
}

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const sp = await searchParams;
  const filters: Filters = {
    q: one(sp.q)?.trim() || undefined,
    location: one(sp.location)?.trim() || undefined,
    remote: Boolean(one(sp.remote)),
  };

  let jobs = [] as Awaited<ReturnType<typeof searchJobs>>["jobs"];
  let total: number | null = null;
  let error: string | null = null;
  try {
    const result = await searchJobs(filters);
    jobs = result.jobs;
    total = result.total;
  } catch (e) {
    error = e instanceof Error ? e.message : "Failed to load jobs";
  }

  return (
    <div className="relative mx-auto max-w-7xl border-x border-border">
      <div className="absolute top-0 left-6 z-10 hidden h-full w-px border-border border-l md:block" />
      <div className="absolute top-0 right-6 z-10 hidden h-full w-px border-border border-r md:block" />

      <Navbar />

      <main className="flex w-full flex-col divide-y divide-border">
        <Hero filters={filters} />

        <section className="w-full px-6 py-10 md:px-10">
          <div className="mx-auto w-full max-w-5xl">
            {!isLive() ? (
              <div className="mb-5 flex items-start gap-2 rounded-lg border border-secondary/30 bg-secondary/5 p-3 text-sm text-muted-foreground">
                <Info className="mt-0.5 size-4 shrink-0 text-secondary" />
                <p>
                  Showing bundled sample jobs. Add a{" "}
                  <a
                    href={siteConfig.signupUrl}
                    className="text-secondary underline underline-offset-2"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    JobsPipe API key
                  </a>{" "}
                  in <code className="font-mono">.env</code> to load live
                  postings from 30+ sources.
                </p>
              </div>
            ) : null}

            {error ? (
              <div className="mb-5 flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">
                <TriangleAlert className="mt-0.5 size-4 shrink-0" />
                <p>{error}</p>
              </div>
            ) : null}

            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-medium tracking-tight">
                {filters.q || filters.location || filters.remote
                  ? "Matching roles"
                  : "Latest roles"}
              </h2>
              <p className="text-sm text-muted-foreground tabular-nums">
                {jobs.length > 0
                  ? `${total ?? jobs.length} ${total === 1 ? "role" : "roles"}`
                  : "No matches"}
              </p>
            </div>

            {jobs.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {jobs.map((job) => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>
            ) : (
              <p className="rounded-lg border border-dashed border-border p-10 text-center text-sm text-muted-foreground">
                No roles match your filters. Try broadening your search.
              </p>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
