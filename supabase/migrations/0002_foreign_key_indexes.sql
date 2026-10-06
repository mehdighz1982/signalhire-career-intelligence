-- Cover foreign keys used by refresh, tracking, and user-scoped dashboard queries.
create index if not exists job_events_tracking_id_idx on public.job_events (tracking_id);
create index if not exists job_scores_user_id_idx on public.job_scores (user_id);
create index if not exists job_sources_company_id_idx on public.job_sources (company_id);
create index if not exists job_tracking_user_id_idx on public.job_tracking (user_id);
create index if not exists jobs_company_id_idx on public.jobs (company_id);
create index if not exists jobs_primary_source_id_idx on public.jobs (primary_source_id);
create index if not exists resumes_user_id_idx on public.resumes (user_id);
create index if not exists search_profiles_user_id_idx on public.search_profiles (user_id);
create index if not exists jobs_open_posted_at_idx on public.jobs (is_open, posted_at desc);
create index if not exists job_tracking_user_stage_idx on public.job_tracking (user_id, stage);
