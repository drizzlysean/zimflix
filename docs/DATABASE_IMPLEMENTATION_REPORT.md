# Database implementation report

**Date:** 15 December 2026

**Project:** `vqsulwwcrirxbymdhdul` (shared with the mobile app)

## Research import

Source: `ZIMFLIX_CONTENT_RESEARCH.zip` (17 December 2026 research build).

Versioned text data lives in `research/content-research-2026-12-17/`. Media binaries remain in the original ZIP and are intentionally not committed.

Reproduce with:

```bash
node scripts/import-content-research.mjs
node scripts/generate-content-research-sql.mjs
```

Validated counts:

| Dataset | Rows |
|---|---|
| Content catalogue | 290 (108 films, 113 music videos, 29 series episodes, 19 podcast episodes, 21 comedy/digital) |
| Personalities | 59 |
| Channels | 70 |
| Media assets | 284 (278 downloaded, 6 failed) |
| Sources and rights | 290 |

Duplicate checks found zero duplicate content IDs, YouTube IDs, personality IDs, channel IDs, asset IDs or source IDs. The importer preserves every original row in `raw`, keeps original IDs, source URLs, YouTube IDs and research dates, and is idempotent (`changed: []` on the second run). Two `profile_image_url` values are source labels rather than URLs; they are preserved in `raw` and flagged, with the structured field set to `null`.

## Rights model

`lib/content/rights.json` and `lib/content/rights.ts` define the canonical statuses and a mapping that never upgrades a source value. Current distribution:

- `not_licensed_embed_candidate_only` — 155
- `unknown_no_permission_confirmed` — 103
- `no_permission_confirmed_third_party` — 31
- `licensed_by_platform_not_by_zimflix` — 1
- Media assets additionally map to `pending-clearance` for 9 research-only images.

No record is `licensed`, `authorised-embed` or `public-domain-verified`. **0 media assets have `commercial_use_allowed = true`.** Embedding requires both a cleared status and an explicit platform embed flag; no record currently qualifies.

`lib/content/providers.ts` centralises provider detection, YouTube watch/embed URLs (privacy-enhanced host) and a playback decision that defaults to external link or unavailable. Apple Music and Spotify remain discovery links; no playback or ownership is assumed.

## Applied schema

Migration: `supabase/migrations/202612180001_content_research_staging.sql`, applied through the authenticated SQL Editor.

New objects:

- `research_import_batches`
- `research_channels`
- `research_personalities`
- `research_content`
- `research_media_assets`
- `research_sources_rights`
- `content_provider_references`
- `content_rights`
- `published_catalogue_metadata` (public metadata-only view)

All research tables have RLS enabled and admin-only policies. `anon` privileges are revoked. Publishing is explicit: `research_content.publication_status` defaults to `unpublished`; the public view filters to `published` and excludes `rejected` rights. The view exposes no artwork, media URL or private asset path.

## Applied import and verification

SQL seeds were generated per table under `research/content-research-2026-12-17/SQL/` and applied in dependency order. Results:

- `research_import_batches=1`
- `research_channels=70`
- `research_personalities=59`
- `research_content=290`
- `research_media_assets=284`
- `research_sources_rights=290`
- `published=0`
- `published_catalogue_metadata rows=0`
- Six research tables verified with RLS enabled.

Anonymous API checks:

| Request | Result |
|---|---|
| `/rest/v1/research_content` | HTTP 401, `42501 permission denied` |
| `/rest/v1/research_media_assets` | HTTP 401, `42501 permission denied` |
| `/rest/v1/published_catalogue_metadata` | HTTP 200, `[]` |

No research media is public. No storage bucket was created yet; the 278 downloaded images remain in the ZIP until a private storage upload is performed with a service-role/server operation.

## Not yet implemented

- Onboarding tables/flows in the web UI (tables `user_onboarding`, `user_interests` and `user_roles` exist from the earlier expansion; no onboarding screens were added in this stage).
- Profile-image upload and storage policies.
- Creator Studio uploads, moderation and publishing.
- Promotion of approved research records into `content` plus provider references.
- Full RLS tests with real viewer/creator/admin accounts.
- Local lint/typecheck/build (local dependencies unavailable); Vercel remote checks are used.
