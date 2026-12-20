-- Zimflix multi-workspace identity and role foundation.
-- Additive only. Applied through the authenticated SQL Editor on 2026-12-20.

create table if not exists public.workspaces (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug = lower(slug) and slug ~ '^[a-z0-9-]+$'),
  name text not null check (char_length(name) between 1 and 80),
  kind text not null check (kind in ('entertainment', 'study', 'teaching', 'creator', 'admin')),
  description text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

insert into public.workspaces (slug, name, kind, description)
values
  ('entertainment', 'Entertainment', 'entertainment', 'Film, series, music, voices, sports and discovery.'),
  ('study', 'Study', 'study', 'Student learning workspace for ZIMSEC and Cambridge pathways.'),
  ('teaching', 'Teaching', 'teaching', 'Educator workspace for lesson authoring and class foundations.'),
  ('creator', 'Creator Studio', 'creator', 'Creator profile, drafts, media and submissions.'),
  ('admin', 'Administration', 'admin', 'Platform moderation, catalogue and operations.')
on conflict (slug) do nothing;

create table if not exists public.organisations (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug = lower(slug) and slug ~ '^[a-z0-9-]+$'),
  name text not null check (char_length(name) between 1 and 160),
  kind text not null default 'other' check (kind in ('school', 'college', 'polytechnic', 'university', 'training_provider', 'company', 'media', 'other')),
  country text not null default 'ZW',
  website_url text,
  is_verified boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.organisation_memberships (
  id uuid primary key default gen_random_uuid(),
  organisation_id uuid not null references public.organisations(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  role text not null check (role in ('member', 'teacher', 'admin', 'owner')),
  status text not null default 'pending' check (status in ('pending', 'active', 'suspended', 'revoked')),
  verified_by uuid references public.profiles(id) on delete set null,
  verified_at timestamptz,
  created_at timestamptz not null default now(),
  unique (organisation_id, user_id, role)
);

create table if not exists public.workspace_memberships (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  role text not null check (role in ('member', 'creator', 'teacher', 'moderator', 'admin')),
  status text not null default 'pending' check (status in ('pending', 'active', 'suspended', 'revoked')),
  granted_by uuid references public.profiles(id) on delete set null,
  granted_at timestamptz,
  created_at timestamptz not null default now(),
  unique (workspace_id, user_id, role)
);

create table if not exists public.student_profiles (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  education_level text,
  curriculum text check (curriculum in ('zimsec', 'cambridge', 'other')),
  institution_id uuid references public.organisations(id) on delete set null,
  subjects text[] not null default '{}',
  study_goals text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.teacher_profiles (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  headline text,
  subjects text[] not null default '{}',
  qualifications text,
  institution_id uuid references public.organisations(id) on delete set null,
  verification_status text not null default 'pending' check (verification_status in ('pending', 'verified', 'rejected')),
  verified_by uuid references public.profiles(id) on delete set null,
  verified_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists workspace_memberships_user_idx on public.workspace_memberships (user_id, status);
create index if not exists workspace_memberships_workspace_idx on public.workspace_memberships (workspace_id, role, status);
create index if not exists organisation_memberships_user_idx on public.organisation_memberships (user_id, status);
create index if not exists student_profiles_institution_idx on public.student_profiles (institution_id);
create index if not exists teacher_profiles_institution_idx on public.teacher_profiles (institution_id);
create index if not exists teacher_profiles_verification_idx on public.teacher_profiles (verification_status);

-- Workspace admins are resolved server-side. SECURITY DEFINER avoids recursive
-- RLS when workspace_memberships policies need to read the same table.
create or replace function private.is_workspace_admin(target_workspace uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $function$
  select exists (
    select 1 from public.workspace_memberships m
    where m.workspace_id = target_workspace
      and m.user_id = (select auth.uid())
      and m.role = 'admin'
      and m.status = 'active'
  ) or private.is_admin();
$function$;

revoke execute on function private.is_workspace_admin(uuid) from public, anon;
grant execute on function private.is_workspace_admin(uuid) to authenticated;

alter table public.workspaces enable row level security;
alter table public.organisations enable row level security;
alter table public.organisation_memberships enable row level security;
alter table public.workspace_memberships enable row level security;
alter table public.student_profiles enable row level security;
alter table public.teacher_profiles enable row level security;

create policy workspaces_public_read on public.workspaces
  for select to anon, authenticated using (is_active);
create policy workspaces_admin on public.workspaces
  for all to authenticated using (private.is_admin()) with check (private.is_admin());

create policy organisations_public_read on public.organisations
  for select to anon, authenticated using (is_verified);
create policy organisations_admin on public.organisations
  for all to authenticated using (private.is_admin()) with check (private.is_admin());

create policy organisation_memberships_select on public.organisation_memberships
  for select to authenticated using (user_id = (select auth.uid()) or private.is_admin());
create policy organisation_memberships_admin on public.organisation_memberships
  for all to authenticated using (private.is_admin()) with check (private.is_admin());

create policy workspace_memberships_select on public.workspace_memberships
  for select to authenticated using (
    user_id = (select auth.uid())
    or private.is_workspace_admin(workspace_id)
  );

create policy student_profiles_select_own on public.student_profiles
  for select to authenticated using (user_id = (select auth.uid()) or private.is_admin());
create policy student_profiles_insert_own on public.student_profiles
  for insert to authenticated with check (user_id = (select auth.uid()));
create policy student_profiles_update_own on public.student_profiles
  for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy student_profiles_admin on public.student_profiles
  for all to authenticated using (private.is_admin()) with check (private.is_admin());

create policy teacher_profiles_select on public.teacher_profiles
  for select to authenticated using (user_id = (select auth.uid()) or private.is_admin());
create policy teacher_profiles_insert_own on public.teacher_profiles
  for insert to authenticated with check (user_id = (select auth.uid()) and verification_status = 'pending');
create policy teacher_profiles_update_own on public.teacher_profiles
  for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy teacher_profiles_admin on public.teacher_profiles
  for all to authenticated using (private.is_admin()) with check (private.is_admin());

-- Membership and verification writes are server-side only.
revoke insert, update, delete on public.workspace_memberships from anon, authenticated;
revoke insert, update, delete on public.organisation_memberships from anon, authenticated;
revoke insert, update, delete on public.workspaces from anon, authenticated;
revoke insert, update, delete on public.organisations from anon, authenticated;
revoke insert, update, delete on public.student_profiles from anon;
revoke insert, update, delete on public.teacher_profiles from anon;
revoke update (verification_status, verified_by, verified_at), insert (verification_status, verified_by, verified_at) on public.teacher_profiles from authenticated;
revoke truncate, references, trigger on public.workspaces, public.organisations, public.organisation_memberships, public.workspace_memberships, public.student_profiles, public.teacher_profiles from anon, authenticated;

drop trigger if exists student_profiles_set_updated_at on public.student_profiles;
create trigger student_profiles_set_updated_at before update on public.student_profiles
  for each row execute function public.set_updated_at();
drop trigger if exists teacher_profiles_set_updated_at on public.teacher_profiles;
create trigger teacher_profiles_set_updated_at before update on public.teacher_profiles
  for each row execute function public.set_updated_at();
