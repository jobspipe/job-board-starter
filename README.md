# Job Board Starter

A niche job board you can ship in an afternoon, powered by the [JobsPipe API](https://jobspipe.dev). Clone it, pick your niche, add your key, deploy.

Built with Next.js (App Router), React 19, Tailwind CSS v4, and a small shadcn-style UI kit. It renders bundled sample jobs out of the box, so it runs with zero setup, then switches to live postings from 60+ sources the moment you add an API key.

## Quick start

```bash
git clone https://github.com/jobspipe/job-board-starter
cd job-board-starter
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). You'll see a working board with sample data.

## Go live

1. Grab a free key at [jobspipe.dev/signup](https://jobspipe.dev/signup) (starts with `jp_live_`).
2. Copy the env file and paste your key:

   ```bash
   cp .env.example .env
   # JOBSPIPE_API_KEY=jp_live_...
   ```

3. Restart `npm run dev`. The board now serves live jobs from Greenhouse, Lever, Ashby, Workday, LinkedIn and more (60+ sources in all) through one normalized API.

The key is only ever read on the server (`lib/jobspipe.ts`), never shipped to the browser.

## Make it yours

- **Niche and branding** - `lib/site.ts` (name, tagline, links).
- **What jobs show** - the default query lives in `app/page.tsx`; the filter mapping to the JobsPipe search API is in `lib/jobspipe.ts`. Narrow it to your niche (a role type, a stack, a region) by setting default filters, e.g. `job_title_or`, `job_location_or`, `remote`.
- **Look and feel** - Tailwind theme tokens in `app/globals.css`, components in `components/ui`.

## How it works

`searchJobs()` in `lib/jobspipe.ts`:

- No key set: filters the bundled `lib/sample-jobs.ts` so you can build offline.
- Key set: `POST https://api.jobspipe.dev/v1/jobs/search` with `Authorization: Bearer <key>`, returning normalized postings.

The full request/response shape is documented at [docs.jobspipe.dev](https://docs.jobspipe.dev) and [jobspipe.dev/openapi](https://jobspipe.dev/openapi).

## Deploy

Any Next.js host works. On Vercel, set `JOBSPIPE_API_KEY` as an environment variable and deploy.

## License

MIT
