-- SignalHire initial schema. Apply through Supabase SQL/MCP after the project is connected.
create extension if not exists pgcrypto;

create type public.employment_type as enum ('full_time', 'part_time', 'contract', 'temporary', 'internship', 'unknown');
create type public.work_model as enum ('remote', 'hybrid', 'on_site', 'unknown');
create type public.evidence_level as enum ('official_full_jd', 'official_status_only', 'indexed_full_jd', 'imported_lead', 'unverified', 'closed');
create type public.application_stage as enum ('review', 'shortlist', 'applied', 'recruiter', 'interview_ready', 'interviews', 'offer', 'rejected', 'archived');
create type public.clearance_requirement as enum ('none_stated', 'ability_to_obtain', 'public_trust', 'active_required', 'unknown');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  home_city text,
  home_state text,
  home_zip text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.search_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  name text not null,
  is_default boolean not null default false,
  keywords text[] not null default '{}',
  industries text[] not null default '{}',
  employment_types public.employment_type[] not null default '{full_time}',
  work_models public.work_model[] not null default '{remote,hybrid}',
  location_query text,
  radius_miles integer check (radius_miles between 1 and 250),
  include_remote boolean not null default true,
  salary_bands text[] not null default '{150000_250000,250000_plus}',
  include_unknown_salary boolean not null default true,
  clearance_options public.clearance_requirement[] not null default '{none_stated,ability_to_obtain,public_trust,unknown}',
  date_window_days integer not null default 30 check (date_window_days between 1 and 90),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.companies (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  industry text,
  company_size_band text,
  priority_tier smallint not null default 2 check (priority_tier between 1 and 3),
  created_at timestamptz not null default now()
);

create table public.job_sources (
  id uuid primary key default gen_random_uuid(),
  company_id uuid references public.companies(id) on delete cascade,
  provider text not null,
  source_name text not null,
  base_url text not null,
  source_kind text not null check (source_kind in ('ats', 'career_portal', 'linkedin_import', 'search_api', 'manual')),
  active boolean not null default true,
  source_config jsonb not null default '{}'::jsonb,
  last_scanned_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.jobs (
  id uuid primary key default gen_random_uuid(),
  canonical_key text not null unique,
  company_id uuid references public.companies(id),
  primary_source_id uuid references public.job_sources(id),
  title text not null,
  requisition_id text,
  url text not null,
  location_text text,
  city text,
  state_region text,
  country text,
  work_model public.work_model not null default 'unknown',
  employment_type public.employment_type not null default 'unknown',
  industry text,
  compensation_min integer,
  compensation_max integer,
  compensation_currency text not null default 'USD',
  clearance public.clearance_requirement not null default 'unknown',
  posted_at timestamptz,
  first_seen_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  closed_at timestamptz,
  is_open boolean not null default true,
  evidence public.evidence_level not null default 'unverified',
  jd_text text,
  jd_hash text,
  raw_payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (compensation_min is null or compensation_min >= 0),
  check (compensation_max is null or compensation_max >= compensation_min)
);

create table public.job_scores (
  id uuid primary key default gen_random_uuid(),
  job_id uuid not null references public.jobs(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  skills_fit numeric(5,2),
  seniority_fit numeric(5,2),
  compensation_fit numeric(5,2),
  location_fit numeric(5,2),
  referral_boost numeric(5,2) not null default 0,
  evidence_confidence numeric(5,2),
  overall_score numeric(5,2),
  rationale jsonb not null default '[]'::jsonb,
  scored_at timestamptz not null default now(),
  unique (job_id, user_id)
);

create table public.job_tracking (
  id uuid primary key default gen_random_uuid(),
  job_id uuid not null references public.jobs(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  stage public.application_stage not null default 'review',
  is_selected boolean not null default false,
  referral_contact text,
  referral_requested_at timestamptz,
  applied_at timestamptz,
  archived_at timestamptz,
  notes text,
  updated_at timestamptz not null default now(),
  unique (job_id, user_id)
);

create table public.job_events (
  id uuid primary key default gen_random_uuid(),
  tracking_id uuid not null references public.job_tracking(id) on delete cascade,
  event_type text not null,
  event_at timestamptz not null default now(),
  payload jsonb not null default '{}'::jsonb
);

create table public.resumes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  name text not null,
  focus text not null,
  storage_path text,
  evidence jsonb not null default '[]'::jsonb,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.search_profiles enable row level security;
alter table public.companies enable row level security;
alter table public.job_sources enable row level security;
alter table public.jobs enable row level security;
alter table public.job_scores enable row level security;
alter table public.job_tracking enable row level security;
alter table public.job_events enable row level security;
alter table public.resumes enable row level security;

create policy "users manage own profile" on public.profiles for all to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);
create policy "users manage own search profiles" on public.search_profiles for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "users read catalog companies" on public.companies for select to authenticated using (true);
create policy "users read catalog sources" on public.job_sources for select to authenticated using (true);
create policy "users read job catalog" on public.jobs for select to authenticated using (true);
create policy "users manage own scores" on public.job_scores for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "users manage own tracking" on public.job_tracking for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "users manage own events" on public.job_events for all to authenticated using (exists (select 1 from public.job_tracking t where t.id = tracking_id and t.user_id = (select auth.uid()))) with check (exists (select 1 from public.job_tracking t where t.id = tracking_id and t.user_id = (select auth.uid())));
create policy "users manage own resumes" on public.resumes for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
