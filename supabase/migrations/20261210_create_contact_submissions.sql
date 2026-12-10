create table if not exists public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  source text not null default 'contact' check (source in ('waitlist', 'contact')),
  full_name text not null,
  company_name text not null default '',
  email text not null,
  country_code text not null,
  mobile text not null,
  query text not null,
  created_at timestamptz not null default now()
);

alter table public.contact_submissions
  add column if not exists company_name text not null default '';

alter table public.contact_submissions enable row level security;

drop policy if exists "Allow public insert" on public.contact_submissions;
create policy "Allow public insert"
  on public.contact_submissions
  for insert
  to anon, authenticated
  with check (true);

notify pgrst, 'reload schema';
