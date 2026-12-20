# Zimflix shared integration contract

**Date:** 20 December 2026

**Database owner:** website repository (`kayslameck5/zimflix`, working branch `feat/streaming-web-client`)
**Mobile consumer:** `drizzlysean/zimflix-mobile`
**Shared project:** `vqsulwwcrirxbymdhdul.supabase.co` (region `eu-central-1`)

## 1. Authority

- The website repository owns versioned SQL migrations, RLS policy design, storage-policy SQL and research imports.
- The mobile app consumes the schema and may propose SQL in `docs/`, but does not apply migrations or hold service-role credentials.
- The Vercel website and Expo app use the same Supabase project and the same account identity.
- Published platform content is the single `content` family. Research staging is a separate, admin-only intake layer.

## 2. Verified state at reconciliation

- Website HEAD: `edf4d56`, clean, pushed to `fork/feat-streaming-web-client`.
- Live schema: **62 base tables + 2 views**, every base table with RLS enabled.
- Views: `viewing_progress` (security-invoker alias of `watch_history`) and `published_catalogue_metadata` (0 rows).
- Storage buckets: **none**.
- Migration history: only `20261119145654 create_waitlist` is tracked, because later migrations were applied manually.
- Research staging: 290 content, 59 personalities, 70 channels, 284 media assets, 290 rights rows; 0 published.
- Mobile repository latest commit: `7447878` (two-experience Entertainment/Study shell).
  **`f16f9f9` was not found in `drizzlysean/zimflix-mobile` or any fetched ref.** No contract was invented for it; the current implementation `7447878` was inspected instead.

## 3. Ownership matrix

| Area | Web | Mobile | Shared |
|---|---|---|---|
| Auth accounts/sessions | SSR cookie client | SecureStore PKCE session | `auth.users`, `profiles` |
| Preferences | `user_preferences` UI | `user_preferences` sync | same rows |
| Catalogue | publishing, admin review | read published rows | `content`, `content_assets`, `content_episodes` |
| Research | import, rights, review | none | admin-only staging |
| Storage | policy SQL, web uploads | avatar/creator uploads | bucket names and `<uid>/...` paths |
| Workspaces | switcher, role checks | future | workspace tables |
| Android release | download resolver | EAS build + GitHub release | release manifest contract |

## 4. Enum values (check constraints)

- `profiles.role`: `viewer`, `creator`, `moderator`, `admin`.
- `content.status`: `draft`, `processing`, `published`, `unpublished`, `archived`.
- `content.kind`: `film`, `series`, `documentary`, `comedy`, `short`, `music_video`, `sports`, `other`.
- `content_assets.status`: `ready`, `processing`, `failed`, `unavailable`; kind `hls`, `video`, `audio`, `trailer`, `caption`, `poster`, `backdrop`.
- Canonical rights: `not_licensed_embed_candidate_only`, `no_permission_confirmed_third_party`, `unknown_no_permission_confirmed`, `licensed_by_platform_not_by_zimflix`, `licensed`, `authorised-embed`, `public-domain-verified`, `pending-clearance`, `rejected`.
- `research_content.publication_status`: `unpublished`, `in_review`, `published`, `rejected`.
- `workspaces.kind`: `entertainment`, `study`, `teaching`, `creator`, `admin`.
- `workspace_memberships.role`: `member`, `creator`, `teacher`, `moderator`, `admin`; status `pending`, `active`, `suspended`, `revoked`.
- `teacher_profiles.verification_status`: `pending`, `verified`, `rejected`.
- `creator_applications.status`: `pending`, `in_review`, `approved`, `rejected`, `withdrawn`.
- `marketplace_orders.status`: `pending`, `paid`, `processing`, `shipped`, `completed`, `cancelled`, `refunded`.

## 5. Table inventory and keys

### Identity

| Table | Primary key | Important foreign keys / columns | RLS summary |
|---|---|---|---|
| `profiles` | `id` (= auth user) | `role`, `username`, `avatar_url`, `preferred_language` | own select/update via policy; admin; `role` column not client-writable |
| `user_preferences` | `user_id` | theme, language, playback flags | own row; admin |
| `user_interests` | `(user_id, interest)` | `user_id → profiles` | own rows; admin |
| `user_onboarding` | `user_id` | step, language, region, preferences, account type | own rows; admin |
| `user_roles` | `id` | `user_id → profiles`, role, granted_by | read own/admin; **no client writes** |
| `workspaces` | `id` | unique slug, kind | public read active; server-side writes |
| `workspace_memberships` | `id` | unique `(workspace_id, user_id, role)` | read own/workspace-admin; **no client writes** |
| `organisations` | `id` | unique slug, kind, verified flag | public read verified; server writes |
| `organisation_memberships` | `id` | unique `(organisation_id, user_id, role)` | own/admin read; server writes |
| `student_profiles` | `user_id` | curriculum, subjects, institution | own row; admin |
| `teacher_profiles` | `user_id` | verification status, subjects, institution | own safe columns; verification server-side |

### Published catalogue

`content` (`id`, unique `slug`, `status`, `kind`, `creator_id → profiles`), `content_assets` (`content_id`), `content_episodes` (`content_id`, `season_id`), `content_availability` (`content_id`), `content_categories`, `genres`, `content_genres` (`content_id`, `genre_id`), `seasons` (`content_id`), `people`, `content_people` (`content_id`, `person_id`), `content_provider_references` (`content_id`, `research_content_id`), `content_rights` (`content_id`, `research_content_id`).

### Music / podcasts / sports

`artists`, `albums` (`artist_id`), `tracks` (`artist_id`, `album_id`), `playlists` (`owner_id`), `playlist_tracks` (`playlist_id`, `track_id`), `podcasts`, `podcast_episodes` (`podcast_id`), `sports_events`.

### Creators

`creator_profiles` (`id → profiles`), `creator_follows`, `creator_applications` (`user_id`), `creator_verifications` (`creator_id`), `creator_content` (`creator_id`, `content_id`), `creator_statistics` (`creator_id`).

### Engagement

`watchlists` (`user_id`, `content_id`), `watch_history` (`user_id`, `content_id`), `viewing_progress` view, `likes`, `comments`, `content_ratings` (`content_id`, `user_id`), `user_follows` (`follower_id`, `followed_id`), `notifications`, `notification_preferences`.

### Education

`educational_lessons`, `courses`, `course_categories`, `course_modules` (`course_id`), `course_enrollments` (`course_id`, `user_id`), `lesson_progress` (`lesson_id`, `user_id`).

### Marketplace

`marketplace_sellers`, `marketplace_products` (`seller_id`), `marketplace_categories`, `marketplace_orders` (`buyer_id`), `marketplace_order_items` (`order_id`, `product_id`).

### Admin / operations

`platform_settings`, `reports`, `moderation_actions` (`report_id`), `audit_logs`, `contact_messages`, `waitlist_signups`.

### Research staging (admin-only)

`research_import_batches`, `research_channels`, `research_personalities`, `research_content`, `research_media_assets`, `research_sources_rights`. Original IDs are text primary keys; `raw jsonb` preserves every source column.

## 6. Mobile contract at `7447878`

Mobile reads/writes: `profiles`, `user_preferences`, `content`, `content_episodes`, `creator_profiles`, `tracks`, `podcast_episodes`, `sports_events`, `marketplace_products`, `notifications`, `educational_lessons`.

- Auth: publishable key only, PKCE, chunked SecureStore session.
- Profile update sends only `full_name`, `bio`, `avatar_url`, `preferred_language`.
- Preferences upsert uses `onConflict: user_id` with `ignoreDuplicates: true`.
- Storage constants: `avatars`, `creator-uploads`; avatar max 5 MB (JPEG/PNG/WebP); creator media max 500 MB.

## 7. Storage contract

Canonical buckets (from the reviewed mobile `docs/storage-buckets.sql`; **not yet applied**):

| Bucket | Visibility | Path convention | Write policy |
|---|---|---|---|
| `avatars` | public read | `<uid>/avatar.<ext>` | owner folder only |
| `posters` | public read | `<content-or-research-id>/<file>` | server/creator moderation only |
| `course-materials` | public read | `<course-id>/<file>` | teacher/admin via server review |
| `creator-uploads` | private | `<uid>/<kind>/<stamp>.<ext>` | owner folder only |
| `videos-private` | private | `<content-id>/<file>` | server-side signed URLs after rights checks |
| `audio-private` | private | `<content-id>/<file>` | server-side signed URLs after rights checks |

No bucket is public-write. Private media is never served through a direct public URL. File type and size validation is enforced in app code and, where possible, bucket settings/policies.

## 8. Catalogue publication rules

1. Research records enter `research_content` as `unpublished`.
2. An administrator verifies Zimbabwean classification, provider URL, identity, ownership/rights evidence and embed permission.
3. The record moves to `in_review`, then `published` or `rejected`. Original research rows and rights history are never overwritten.
4. `published_catalogue_metadata` exposes only id, title, type, category, year, language, country, credit, platform, external URL, YouTube ID, rights status and source URL. It exposes no artwork, media URL or private path.
5. Promotion into `content` is a separate reviewed server operation. Research IDs remain traceable through `content_provider_references.research_content_id` and `content_rights.research_content_id`.
6. Artwork or embedded playback requires a cleared rights status **and** explicit commercial-use/embed permission. Currently zero records qualify.

## 9. API and query contracts

- **PostgREST:** `/rest/v1/<table>` with the publishable key. `anon` may read only published/public rows; research and workspace tables are denied (verified `42501`).
- **Public metadata:** `/rest/v1/published_catalogue_metadata` → `[]` until approval (verified HTTP 200).
- **App version:** `/api/app-version` → `{ available, platform, version, versionCode, releaseDate, downloadUrl, releaseNotesUrl, sha256, minimumSupportedVersion, apkSize }` or `{ available:false, status }`.
- **APK:** `/download/android` → 302 to the latest stable signed APK, or 503 with an honest unavailable page.
- **Download page:** `/download` → Android/iOS/desktop states.
- **Storage:** public objects via `/storage/v1/object/public/<bucket>/<path>`; private objects only via short-lived signed URLs minted server-side.
- **Auth:** web uses SSR cookies; mobile uses PKCE + SecureStore. Both resolve the same `auth.users.id`.

## 10. RLS authority

- `private.is_admin()` reads `profiles.role` or server-set JWT `app_metadata.role`.
- `private.is_workspace_admin(workspace_id)` checks an active workspace admin membership or global admin.
- Client roles cannot write `profiles.role`, `user_roles`, workspace memberships, teacher verification or organisation memberships.
- Creator/admin policies are evaluated in the database, never only in the client.
- Service-role credentials remain server-only.

## 11. Migration ownership and ledger

| Version | Name | State |
|---|---|---|
| 202611190001 | create_waitlist | applied, tracked |
| 202612100001 | platform_core | applied manually |
| 202612120001 | phase2_platform_expansion | applied manually |
| 202612120002 | security_hardening | applied manually |
| 202612180001 | content_research_staging | applied manually |
| 202612200001 | workspaces_and_roles | **authored, NOT applied** |

No migration may be replayed blindly. Before `supabase db push`, reconcile the ledger with the live schema.

## 12. Open items

1. Apply `202612200001_workspaces_and_roles.sql` when the Supabase dashboard session is active, then verify RLS and seeded workspaces.
2. Apply the storage SQL after joint review; then implement web/mobile uploads.
3. Resolve `f16f9f9`: it is not in the mobile repository. Ask the mobile agent for the correct commit.
4. Promote research records only after rights review; none are currently eligible.
5. Add social-foundation tables (posts, comments/replies, reposts, saves, hashtags, blocks) in a later additive migration.
6. Add education taxonomy and versioned curricula with source provenance.
