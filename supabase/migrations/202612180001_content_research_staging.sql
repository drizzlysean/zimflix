-- Zimflix content research staging and rights model.
-- Additive only. Preserves original research IDs and raw metadata.
-- Applied manually through the Supabase SQL Editor on 2026-12-18.

create table if not exists public.research_import_batches (
  id uuid primary key default gen_random_uuid(),
  batch_key text not null unique,
  source_archive text,
  research_date date,
  summary jsonb not null default '{}'::jsonb check (jsonb_typeof(summary) = 'object'),
  status text not null default 'staged' check (status in ('staged', 'reviewed', 'published', 'rejected')),
  imported_by uuid references public.profiles(id) on delete set null,
  imported_at timestamptz not null default now()
);

create table if not exists public.research_channels (
  id text primary key,
  batch_id uuid not null references public.research_import_batches(id) on delete cascade,
  name text not null,
  channel_type text,
  platform text,
  url text,
  owner_or_creator text,
  subscriber_count text,
  profile_image_url text,
  banner_url text,
  country text,
  primary_language text,
  categories text[] not null default '{}',
  verification_status text,
  research_date date,
  raw jsonb not null,
  imported_at timestamptz not null default now()
);

create table if not exists public.research_personalities (
  id text primary key,
  batch_id uuid not null references public.research_import_batches(id) on delete cascade,
  name text not null,
  stage_name text,
  category text,
  biography text,
  profession text,
  primary_genre text,
  youtube_url text,
  instagram_url text,
  facebook_url text,
  tiktok_url text,
  website_url text,
  profile_image_url text,
  image_rights_status text,
  verification_status text,
  raw jsonb not null,
  imported_at timestamptz not null default now()
);

create table if not exists public.research_content (
  id text primary key,
  batch_id uuid not null references public.research_import_batches(id) on delete cascade,
  title text not null,
  original_title text,
  content_type text not null,
  category text,
  genre text,
  description text,
  language text,
  country text,
  release_year integer,
  duration text,
  season_count integer,
  episode_count integer,
  creator_or_artist text,
  production_company text,
  publisher text,
  platform text,
  direct_access_url text,
  youtube_video_id text,
  youtube_channel text,
  youtube_channel_url text,
  thumbnail_url text,
  access_type text,
  availability_status text,
  free_or_paid text,
  login_required boolean,
  embed_supported boolean,
  source_licensing_status text,
  rights_status text not null default 'unknown_no_permission_confirmed',
  rights_holder text,
  rights_contact_url text,
  source_url text,
  verification_status text,
  research_date date,
  notes text,
  publication_status text not null default 'unpublished' check (publication_status in ('unpublished', 'in_review', 'published', 'rejected')),
  approved_by uuid references public.profiles(id) on delete set null,
  approved_at timestamptz,
  raw jsonb not null,
  imported_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.research_media_assets (
  id text primary key,
  batch_id uuid not null references public.research_import_batches(id) on delete cascade,
  content_id text,
  personality_id text,
  asset_type text not null,
  filename text,
  original_url text,
  source_website text,
  width integer,
  height integer,
  format text,
  file_size bigint,
  rights_holder text,
  source_licensing_status text,
  rights_status text not null default 'unknown_no_permission_confirmed',
  attribution_required boolean,
  commercial_use_allowed boolean,
  download_status text,
  storage_path text,
  raw jsonb not null,
  imported_at timestamptz not null default now()
);

create table if not exists public.research_sources_rights (
  id text primary key,
  batch_id uuid not null references public.research_import_batches(id) on delete cascade,
  record_id text not null,
  source_url text,
  source_type text,
  publisher text,
  rights_holder text,
  usage_permissions text,
  canonical_status text not null default 'unknown_no_permission_confirmed',
  attribution_requirements text,
  contact_information text,
  research_date date,
  raw jsonb not null,
  imported_at timestamptz not null default now()
);

create index if not exists research_content_batch_idx on public.research_content (batch_id, content_type);
create index if not exists research_content_youtube_idx on public.research_content (youtube_video_id) where youtube_video_id is not null;
create index if not exists research_content_rights_idx on public.research_content (rights_status, publication_status);
create index if not exists research_media_content_idx on public.research_media_assets (content_id);
create index if not exists research_media_rights_idx on public.research_media_assets (rights_status);
create index if not exists research_sources_record_idx on public.research_sources_rights (record_id);

-- Provider references for the main platform catalogue.
create table if not exists public.content_provider_references (
  id uuid primary key default gen_random_uuid(),
  content_id uuid references public.content(id) on delete cascade,
  research_content_id text references public.research_content(id) on delete set null,
  provider text not null,
  external_id text,
  url text,
  embed_allowed boolean not null default false,
  metadata jsonb not null default '{}'::jsonb check (jsonb_typeof(metadata) = 'object'),
  created_at timestamptz not null default now(),
  unique (content_id, provider, external_id)
);

create index if not exists content_provider_research_idx on public.content_provider_references (research_content_id);

-- Explicit rights decisions, separate from research claims.
create table if not exists public.content_rights (
  id uuid primary key default gen_random_uuid(),
  content_id uuid references public.content(id) on delete cascade,
  research_content_id text references public.research_content(id) on delete set null,
  rights_status text not null check (rights_status in (
    'not_licensed_embed_candidate_only', 'no_permission_confirmed_third_party',
    'unknown_no_permission_confirmed', 'licensed_by_platform_not_by_zimflix',
    'licensed', 'authorised-embed', 'public-domain-verified',
    'pending-clearance', 'rejected'
  )),
  rights_holder text,
  licence_terms text,
  evidence_url text,
  reviewed_by uuid references public.profiles(id) on delete set null,
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists content_rights_content_idx on public.content_rights (content_id);

alter table public.research_import_batches enable row level security;
alter table public.research_channels enable row level security;
alter table public.research_personalities enable row level security;
alter table public.research_content enable row level security;
alter table public.research_media_assets enable row level security;
alter table public.research_sources_rights enable row level security;
alter table public.content_provider_references enable row level security;
alter table public.content_rights enable row level security;

create policy research_batches_admin on public.research_import_batches
  for all to authenticated using (private.is_admin()) with check (private.is_admin());
create policy research_channels_admin on public.research_channels
  for all to authenticated using (private.is_admin()) with check (private.is_admin());
create policy research_personalities_admin on public.research_personalities
  for all to authenticated using (private.is_admin()) with check (private.is_admin());
create policy research_content_admin on public.research_content
  for all to authenticated using (private.is_admin()) with check (private.is_admin());
create policy research_media_admin on public.research_media_assets
  for all to authenticated using (private.is_admin()) with check (private.is_admin());
create policy research_sources_admin on public.research_sources_rights
  for all to authenticated using (private.is_admin()) with check (private.is_admin());
create policy content_provider_references_admin on public.content_provider_references
  for all to authenticated using (private.is_admin()) with check (private.is_admin());
create policy content_rights_admin on public.content_rights
  for all to authenticated using (private.is_admin()) with check (private.is_admin());

revoke all on public.research_import_batches from anon;
revoke all on public.research_channels from anon;
revoke all on public.research_personalities from anon;
revoke all on public.research_content from anon;
revoke all on public.research_media_assets from anon;
revoke all on public.research_sources_rights from anon;
revoke all on public.content_provider_references from anon;
revoke all on public.content_rights from anon;
revoke truncate, references, trigger on public.research_import_batches from authenticated;
revoke truncate, references, trigger on public.research_channels from authenticated;
revoke truncate, references, trigger on public.research_personalities from authenticated;
revoke truncate, references, trigger on public.research_content from authenticated;
revoke truncate, references, trigger on public.research_media_assets from authenticated;
revoke truncate, references, trigger on public.research_sources_rights from authenticated;
revoke truncate, references, trigger on public.content_provider_references from authenticated;
revoke truncate, references, trigger on public.content_rights from authenticated;

-- Public projection: metadata and link-outs only, never artwork or private media.
-- It stays empty until an administrator explicitly publishes a reviewed record.
create or replace view public.published_catalogue_metadata as
select
  c.id,
  c.title,
  c.content_type,
  c.category,
  c.release_year,
  c.language,
  c.country,
  c.creator_or_artist,
  c.platform,
  coalesce(
    c.direct_access_url,
    case when c.youtube_video_id is not null then 'https://www.youtube.com/watch?v=' || c.youtube_video_id end
  ) as external_url,
  c.youtube_video_id,
  c.rights_status,
  c.source_url
from public.research_content c
where c.publication_status = 'published'
  and c.rights_status <> 'rejected';

grant select on public.published_catalogue_metadata to anon, authenticated;

drop trigger if exists research_content_set_updated_at on public.research_content;
create trigger research_content_set_updated_at before update on public.research_content
  for each row execute function public.set_updated_at();
drop trigger if exists content_rights_set_updated_at on public.content_rights;
create trigger content_rights_set_updated_at before update on public.content_rights
  for each row execute function public.set_updated_at();
