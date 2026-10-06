# SignalHire Career Intelligence

Private, cybersecurity-first job intelligence and application tracking.

## Current first release

- Cybersecurity role discovery and evidence-aware shortlist dashboard
- Remote U.S. and DMV hybrid/on-site search policy
- Multi-select compensation bands, including unknown-salary results
- Work model, clearance, industry, date-window, and pipeline controls
- Job lifecycle tracking from review through offer, rejection, and archive
- Target-company portal catalog seeded from the supplied job research inventory
- Supabase schema with per-user Row Level Security policies
- GitHub Actions framework for manual or scheduled refreshes

## Source policy

Official ATS/career portals are the primary evidence sources. LinkedIn is used through user-imported links or permitted provider APIs; the application never stores LinkedIn passwords or scrapes authenticated pages. A job is only closed after an explicit closed/removed signal.

The first catalog contains high-priority companies recovered from the supplied matrix. The source framework is designed to add the broader S&P 100 and sector-target catalog after each portal is verified; a URL is never fabricated merely to make the directory look complete.

## Local development

```bash
npm install
npm run dev
```

## Production setup

1. Create a private Supabase project and authenticate its MCP/CLI connection.
2. Apply `supabase/migrations/0001_initial_schema.sql` through Supabase SQL.
3. Configure email delivery and a permitted job-data/search provider.
4. Add repository secrets listed in `.env.example` and enable the scheduled workflow.

The service-role key belongs only in GitHub Actions or server-side jobs—never in the browser.
