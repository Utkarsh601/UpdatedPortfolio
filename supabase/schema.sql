create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  summary text not null,
  description text not null,
  technologies text[] not null default '{}',
  repository_url text,
  demo_url text,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.projects enable row level security;

drop policy if exists "Admin API can read projects" on public.projects;
drop policy if exists "Admin API can create projects" on public.projects;
drop policy if exists "Read published projects" on public.projects;
revoke all on public.projects from public, anon, authenticated;
grant select on public.projects to anon, authenticated;
grant select, insert, update on public.projects to service_role;
create policy "Read published projects" on public.projects for select to anon, authenticated using (published);
