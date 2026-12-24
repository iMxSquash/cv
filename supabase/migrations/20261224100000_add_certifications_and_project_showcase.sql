-- Certifications get their own list, and projects can be showcased on the website by category
-- while the printable resume keeps its own selection. The headline gets an English version.
create type public.cv_certification_issuer as enum ('claude', 'openai', 'google', 'freecodecamp');

create table public.cv_certifications (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  -- Picks the logo; the displayed name is `issuer`.
  issuer_key public.cv_certification_issuer not null,
  issuer text not null,
  issued_on date not null,
  -- Null: no expiry date.
  expires_on date,
  -- Public verification page.
  url text not null check (url ~ '^https://'),
  sort_order integer not null default 0,
  visible boolean not null default true,
  created_at timestamptz not null default now(),
  check (expires_on is null or expires_on > issued_on)
);

comment on table public.cv_certifications is 'Resume certifications managed from the cv repo /admin backoffice.';

alter table public.cv_certifications enable row level security;

create policy "Public can read visible certifications"
  on public.cv_certifications for select to anon using (visible = true);
create policy "Authenticated users can manage certifications"
  on public.cv_certifications for all to authenticated using (true) with check (true);

revoke insert, update, delete, truncate on public.cv_certifications from anon;

insert into public.cv_certifications (name, issuer_key, issuer, issued_on, expires_on, url, sort_order) values
  ('AI Fluency: Framework and foundations', 'claude', 'Claude Academy', '2026-12-19', null, 'https://academy.claude.com/verify/b881f2f8c2be154d1c8d5eab00e7c293', 0),
  ('AI Foundations', 'openai', 'OpenAI Academy', '2026-12-19', '2027-06-19', 'https://oaiacademy.credential.net/042af2ab-6d58-4c46-a937-277b25139a4a', 1),
  ('Introduction to Generative AI', 'google', 'Google Skills', '2026-12-19', null, 'https://www.skills.google/public_profiles/41add21e-2ba7-4d6a-b3af-f393f2d815d7/badges/30448845', 2),
  ('Responsive Web Design', 'freecodecamp', 'freeCodeCamp', '2024-03-11', null, 'https://www.freecodecamp.org/certification/b2b/responsive-web-design', 3),
  ('JavaScript Algorithms and Data Structures', 'freecodecamp', 'freeCodeCamp', '2024-03-13', null, 'https://www.freecodecamp.org/certification/b2b/javascript-algorithms-and-data-structures-v8', 4);

create type public.cv_project_category as enum ('website', 'application', 'automation');

alter table public.cv_projects
  -- Null: not shown on the website.
  add column category public.cv_project_category,
  add column is_printed boolean not null default true,
  add column description_en text;

alter table public.cv_profile add column headline_en text;
