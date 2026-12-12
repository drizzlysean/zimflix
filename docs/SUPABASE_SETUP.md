# Supabase setup and current status

**Date:** 12 December 2026

**Project reference:** `vqsulwwcrirxbymdhdul`  
**Project URL:** `https://vqsulwwcrirxbymdhdul.supabase.co`  
**Region:** `eu-central-1` (as supplied; not independently re-checked)

## What was verified

- The project is reachable now. `GET /auth/v1/health` with the publishable key returns HTTP 200 (`GoTrue v2.199.0`).
- An anonymous `GET /rest/v1/waitlist_signups?select=id&limit=1` returns **HTTP 401 / PostgreSQL 42501 permission denied**. No waitlist rows were read. This is consistent with the preserved insert-only RLS and restricted grants.
- The publishable key is public and already in `.env.example`. No service-role key is present in this checkout.

## What could not be done

The Supabase dashboard requires sign-in and the configured browser session is not authenticated. Therefore this task could not:

- inspect the live tables, policies, grants, triggers or data;
- open the SQL Editor or apply migrations;
- inspect Auth providers, Storage buckets, Edge Functions or logs;
- configure admin/creator roles or test RLS as real users.

Do not paste service-role keys, database passwords or signing credentials into chat. Sign in to the dashboard yourself, or provide a Supabase access token through secure environment configuration.

## Existing migrations

| File | Status |
|---|---|
| `supabase/migrations/202611190001_create_waitlist.sql` | Preserved original waitlist schema + insert-only RLS |
| `supabase/migrations/202612100001_platform_core.sql` | **Additive proposal, not applied.** Creates core profiles, content, Study, music, podcasts, sports, market, creator, library and engagement tables with RLS |

The proposal must not be applied blindly: inspect the real production schema first, take a backup, test in staging, then apply additively. Never reset the project, drop `waitlist_signups`, delete rows or replace existing policies with unrestricted ones.

## Safe path once dashboard access exists

1. Inspect existing tables, columns, grants, policies, triggers and data in `public` and `auth`.
2. Compare them with both migration files and record drift.
3. Back up the project.
4. Apply to a disposable staging project, not production, and run policy tests for `anon`, a normal user, another user, creator and admin.
5. Apply additively to production only with approval.
6. Verify `waitlist_signups` inserts still succeed and anonymous reads/updates/deletes still fail.
7. Configure server-only secrets in Vercel/Supabase, never in the repository.

## Storage

No bucket was created or inspected. The planned buckets (`profile-avatars`, `content-posters`, `content-backdrops`, `creator-assets`, `content-media`, `music-artwork`, `course-assets`) are not implemented in this environment. Basic object storage is not a complete video-delivery system; playback still needs licensed, processed media and a delivery design.
