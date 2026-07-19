import { ArrowUpRight, MapPin, Wifi } from "lucide-react";
import type { Job } from "@/lib/jobspipe";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

function salary(job: Job): string | null {
  const min = job.min_annual_salary_usd;
  const max = job.max_annual_salary_usd;
  if (!min && !max) return null;
  const fmt = (n: number) => `$${Math.round(n / 1000)}k`;
  if (min && max) return `${fmt(min)} - ${fmt(max)}`;
  return fmt((min ?? max) as number);
}

function timeAgo(date?: string | null): string | null {
  if (!date) return null;
  const then = new Date(date).getTime();
  if (Number.isNaN(then)) return null;
  const days = Math.floor((Date.now() - then) / 86_400_000);
  if (days <= 0) return "today";
  if (days === 1) return "1 day ago";
  if (days < 30) return `${days} days ago`;
  return `${Math.floor(days / 30)}mo ago`;
}

export function JobCard({ job }: { job: Job }) {
  const pay = salary(job);
  const posted = timeAgo(job.date_posted);
  const tech = (job.technology_slugs ?? []).slice(0, 4);

  return (
    <Card className="flex flex-col transition-shadow hover:shadow-md">
      <CardContent className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate font-semibold leading-tight">
              {job.job_title}
            </h3>
            <p className="mt-0.5 truncate text-sm text-muted-foreground">
              {job.company}
            </p>
          </div>
          {pay ? (
            <Badge variant="secondary" className="tabular-nums">
              {pay}
            </Badge>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
          {job.location ? (
            <span className="inline-flex items-center gap-1">
              <MapPin className="size-3" />
              {job.location}
            </span>
          ) : null}
          {job.remote ? (
            <span className="inline-flex items-center gap-1 text-secondary">
              <Wifi className="size-3" />
              Remote
            </span>
          ) : null}
          {posted ? <span>{posted}</span> : null}
        </div>

        {tech.length > 0 ? (
          <div className="mt-1 flex flex-wrap gap-1.5">
            {job.seniority ? (
              <Badge variant="outline" className="capitalize">
                {job.seniority}
              </Badge>
            ) : null}
            {tech.map((t) => (
              <Badge key={t} variant="muted">
                {t}
              </Badge>
            ))}
          </div>
        ) : job.seniority ? (
          <Badge variant="outline" className="mt-1 capitalize">
            {job.seniority}
          </Badge>
        ) : null}
      </CardContent>

      <CardFooter className="p-5 pt-0">
        <Button asChild variant="outline" size="sm" className="w-full">
          <a href={job.final_url ?? "#"} target="_blank" rel="noopener noreferrer">
            View role
            <ArrowUpRight className="size-4" />
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
}
