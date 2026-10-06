-- Initial verified target-company catalog. Add sources only through reviewed portals.
with source_rows(name, industry, portal) as (
  values
    ('Anthropic', 'Technology / AI', 'https://www.anthropic.com/careers'),
    ('Capital One', 'Banking', 'https://www.capitalonecareers.com/'),
    ('CrowdStrike', 'Cybersecurity', 'https://crowdstrike.wd5.myworkdayjobs.com/crowdstrikecareers'),
    ('Micron Technology', 'Technology', 'https://careers.micron.com/'),
    ('Booz Allen Hamilton', 'Consulting / Government', 'https://careers.boozallen.com/'),
    ('Amazon Web Services', 'Cloud', 'https://www.amazon.jobs/'),
    ('Google', 'Technology / AI', 'https://www.google.com/about/careers/applications/jobs/results/'),
    ('Microsoft', 'Technology / AI', 'https://jobs.careers.microsoft.com/'),
    ('Meta', 'Technology / AI', 'https://www.metacareers.com/'),
    ('OpenAI', 'Technology / AI', 'https://openai.com/careers/'),
    ('Cisco', 'Technology', 'https://jobs.cisco.com/'),
    ('Okta', 'Cybersecurity', 'https://www.okta.com/company/careers/'),
    ('Palo Alto Networks', 'Cybersecurity', 'https://jobs.paloaltonetworks.com/'),
    ('Salesforce', 'Technology', 'https://careers.salesforce.com/'),
    ('Oracle', 'Technology / Cloud', 'https://careers.oracle.com/'),
    ('JPMorganChase', 'Banking', 'https://www.jpmorganchase.com/careers'),
    ('Visa', 'Finance', 'https://corporate.visa.com/en/careers.html'),
    ('Freddie Mac', 'Finance', 'https://careers.freddiemac.com/'),
    ('Fannie Mae', 'Finance', 'https://careers.fanniemae.com/'),
    ('Humana', 'Healthcare', 'https://careers.humana.com/'),
    ('Warner Bros. Discovery', 'Entertainment', 'https://careers.wbd.com/'),
    ('Verizon', 'Communications', 'https://mycareer.verizon.com/'),
    ('Accenture', 'Consulting', 'https://www.accenture.com/us-en/careers'),
    ('PwC', 'Consulting', 'https://www.pwc.com/us/en/careers.html'),
    ('GuidePoint Security', 'Cybersecurity', 'https://www.guidepointsecurity.com/careers/')
), upserted_companies as (
  insert into public.companies (name, industry, priority_tier)
  select name, industry, 1 from source_rows
  on conflict (name) do update set industry = excluded.industry
  returning id, name
)
insert into public.job_sources (company_id, provider, source_name, base_url, source_kind, source_config)
select c.id, 'reviewed_portal', r.name || ' career portal', r.portal, 'career_portal', jsonb_build_object('seeded', true)
from source_rows r join upserted_companies c on c.name = r.name;
