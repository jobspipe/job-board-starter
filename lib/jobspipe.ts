import { SAMPLE_JOBS } from "@/lib/sample-jobs";

export type Job = {
  id: string;
  job_title: string;
  company: string;
  company_domain?: string | null;
  location?: string | null;
  country_code?: string | null;
  remote?: boolean | null;
  seniority?: string | null;
  min_annual_salary_usd?: number | null;
  max_annual_salary_usd?: number | null;
  date_posted?: string | null;
  technology_slugs?: string[] | null;
  final_url?: string | null;
};

export type Filters = {
  q?: string;
  location?: string;
  remote?: boolean;
};

export type SearchResult = {
  jobs: Job[];
  total: number | null;
  mode: "live" | "sample";
};

const BASE_URL = process.env.JOBSPIPE_BASE_URL ?? "https://api.jobspipe.dev";
const LIMIT = 24;

export function isLive(): boolean {
  return Boolean(process.env.JOBSPIPE_API_KEY);
}

export async function searchJobs(filters: Filters): Promise<SearchResult> {
  if (!isLive()) {
    return { jobs: filterSample(filters), total: null, mode: "sample" };
  }

  const body: Record<string, unknown> = {
    limit: LIMIT,
    include_total_results: true,
  };
  if (filters.q) body.job_title_or = [filters.q];
  if (filters.location) body.job_location_or = [filters.location];
  if (filters.remote) body.remote = true;

  const res = await fetch(`${BASE_URL}/v1/jobs/search`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.JOBSPIPE_API_KEY}`,
    },
    body: JSON.stringify(body),
    next: { revalidate: 300 },
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`JobsPipe API ${res.status}: ${detail.slice(0, 200)}`);
  }

  const json = (await res.json()) as {
    metadata?: { total_results?: number | null };
    data?: Job[];
  };
  return {
    jobs: json.data ?? [],
    total: json.metadata?.total_results ?? null,
    mode: "live",
  };
}

function filterSample(filters: Filters): Job[] {
  const q = filters.q?.toLowerCase().trim();
  const loc = filters.location?.toLowerCase().trim();
  return SAMPLE_JOBS.filter((job) => {
    if (filters.remote && !job.remote) return false;
    if (q && !`${job.job_title} ${job.company}`.toLowerCase().includes(q)) return false;
    if (loc && !(job.location ?? "").toLowerCase().includes(loc)) return false;
    return true;
  });
}
