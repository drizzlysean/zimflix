# Canonical Zimflix schema and migration ownership

**Date:** 20 December 2026

## Sources reconciled

- Website migrations: `202611190001_create_waitlist.sql`, `202612100001_platform_core.sql`, `202612120001_phase2_platform_expansion.sql`, `202612120002_security_hardening.sql`, `202612180001_content_research_staging.sql`.
- Mobile proposals: `docs/supabase-catalogue-schema.sql` (superseded, do not apply), `docs/storage-buckets.sql` (storage plan), `docs/DATABASE_SCHEMA_REVIEW.md`.
- Live Supabase project `vqsulwwcrirxbymdhdul`, inspected through the authenticated SQL Editor on 20 December 2026.

## Verified live state

- **62 base tables + 2 views**, every base table with RLS enabled.
- Views: `viewing_progress` (security-invoker alias of `watch_history`) and `published_catalogue_metadata` (metadata-only public projection, 0 rows).
- **Storage buckets: none.** The mobile storage SQL has not been applied.
- **Migration history: only `20261119145654 create_waitlist`**, because later migrations were applied manually through the SQL Editor.
- `auth.users = 3`; no user identities were read or exposed.
- Research staging: `research_content = 290`, `research_media_assets = 284`; nothing published.
- No `content` catalogue rows exist in the main table yet.

## Conflict resolution

| Question | Resolution |
|---|---|
| 993 staging rows vs “no catalogue rows” | Both are true. 993 rows are in `research_*` staging; the main `content` table is empty. Mobile reads `content`, so it sees no catalogue until records are reviewed and promoted. |
| `research_content` vs mobile catalogue tables | `research_content` is an admin-only, raw-preserving staging table. `content` is the published platform catalogue. Promotion is a reviewed server operation, never automatic. Do not create a second catalogue. |
| Why `published_catalogue_metadata` is empty | `research_content.publication_status` defaults to `unpublished`; no record has been reviewed and published. |
| `user_onboarding`, `user_interests`, `user_roles` | They exist in the live project from the Phase 2 expansion. Reuse them; do not create duplicates. |
| Storage | Adopt the reviewed mobile bucket names as canonical: `avatars` (public), `posters` (public), `course-materials` (public), `creator-uploads` (private), `videos-private` (private), `audio-private` (private). No bucket is public-write. |
| Migration history | Do not rewrite `supabase_migrations`. Maintain the ledger below and reconcile before any `supabase db push`. |

## Ownership

1. **Website repository owns shared schema migrations.** It is the single source of versioned SQL for the shared Supabase project.
2. **Mobile repository consumes the schema.** It may propose SQL in `docs/`, but does not apply migrations independently. It generates/uses shared types and never holds service-role credentials.
3. **Storage SQL is jointly reviewed**, then applied once by the website owner with the dashboard/service role. Bucket names above are canonical.
4. **Research imports are website-owned.** The importer preserves source IDs and rights; media remains private and uncommitted.
5. **Role grants are server-side.** No client may self-grant creator, teacher or admin membership.

## Migration ledger

| Version | Name | State |
|---|---|---|
| 202611190001 | create_waitlist | Applied; tracked |
| 202612100001 | platform_core | Applied manually |
| 202612120001 | phase2_platform_expansion | Applied manually |
| 202612120002 | security_hardening | Applied manually |
| 202612180001 | content_research_staging | Applied manually |
| 202612200001 | workspaces_and_roles | This phase |

Every later migration is additive and recorded here with its verification evidence. Never reset the project or replay applied files.

## Next schema phases

1. Education taxonomy and versioned curricula with source provenance.
2. Social foundation (posts, media, comments, reposts, saves, hashtags, blocks).
3. Storage buckets and policies, then profile and creator uploads.
4. Content promotion workflow from research staging to published catalogue.
5. Creator Studio submissions, moderation and publishing.
