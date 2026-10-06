/**
 * Refresh framework intentionally does not scrape authenticated LinkedIn pages.
 * Production implementation uses provider APIs and public/official ATS sources,
 * writes source snapshots, and only closes a job after an explicit closed signal.
 */
import companies from './target-companies.json' with { type: 'json' }

if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
  console.log(`Dry run: ${companies.length} configured target-company portals. Add Supabase secrets before enabling writes.`)
  process.exit(0)
}

console.log('Refresh worker scaffold is configured. Provider-specific fetchers are enabled only after an approved job-data API is connected.')
