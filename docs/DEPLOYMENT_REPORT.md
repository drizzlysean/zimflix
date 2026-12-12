# Zimflix Vercel preview deployment report

**Date:** 12 December 2026

**Branch:** `feat/streaming-web-client`

**Remote:** `fork` (`drizzlysean/zimflix`); original `origin` (`kayslameck5/zimflix`) was not changed

**Application commit verified:** `bfb6c188758816f7e70d5ca5d8945da11111b9ab` (`bfb6c18`)

**Vercel project:** existing `zimflix` in scope `zimflix`; no project created

**Deployment type:** preview only; production was not deployed
**No secrets, production migration, Supabase policy, or content changes were made.**

## Deployment

| Field | Verified value |
|---|---|
| Deployment ID | `dpl_4bZN4CofQCQMYVGwnPeer9eHTBC6` |
| Preview URL | https://zimflix-h82b3hx1i-zimflix.vercel.app |
| Inspector URL | https://vercel.com/zimflix/zimflix/4bZN4CofQCQMYVGwnPeer9eHTBC6 |
| Target | `preview` (not production) |
| Source commit | `bfb6c188758816f7e70d5ca5d8945da11111b9ab` |
| Build status | `READY` |
| Framework version | Next.js `15.5.29` |

`vercel inspect https://zimflix-h82b3hx1i-zimflix.vercel.app --scope zimflix` reported **Ready** for `dpl_4bZN4CofQCQMYVGwnPeer9eHTBC6`. Vercel Deployment Protection was not changed; checks used the project's existing automation protection bypass. No production promotion was attempted.

## Checks performed

### Passed

- `git diff --check`.
- JSON validation and source inspection of `package.json`, `middleware.ts`, `next.config.ts`, app server guards, `docs/HYPERAGENT_HANDOFF.md`, and relevant `@vercel/next` installed adapter source.
- Confirmation from `git diff c3094a9` that `middleware.ts`, `package.json`, `next.config.ts`, and `package-lock.json` match known baseline `c3094a9`, which contains the patched **Next.js `15.5.29`**, `@next/*`, and `eslint-config-next` security update. The earlier vulnerable `15.5.6` source was replaced; production aliases were not checked or changed.
- **Vercel remote `npm run build`.**
- **Vercel remote linting** (`Linting` in `next build`).
- **Vercel remote type checking** (`Checking validity of types` in `next build`).
- **47 generated routes**; build output reports `Generating static pages (47/47)`, plus middleware.
- Static public asset check: `/brand/brand-tokens.json` returned the approved Zimflix v1.3 asset; no content was altered.
- Failed diagnostic routes, temporary `postbuild` instrumentation, generated inspection scripts, test middleware, and uncommitted test artifacts were removed; failed experimental commits were reverted in committed history rather than rewritten or force-pushed.
- Committed source + pushed branch `feat/streaming-web-client` to `fork`.

### Failed / not completed

- **Runtime verification failed.** All required tested pages returned Vercel `MIDDLEWARE_INVOCATION_FAILED`, HTTP 500, not rendered Zimflix content:
  - `/`
  - `/platform`
  - `/study`
  - `/creators`
  - `/about`
  - `/faq`
  - `/updates`
  - `/login`
  - `/admin`
- Checks for rendered `Zimflix`, `MIDDLEWARE_INVOCATION_FAILED`, `Internal Server Error`, and `Cannot use import statement outside a module` were run; rendered `Zimflix`, `MIDDLEWARE_INVOCATION_FAILED`, and `Cannot use import statement outside a module` checks failed. `MIDDLEWARE_INVOCATION_FAILED` and a server error response were observed; `Internal Server Error` specifically was not shown in the response body, but runtime verification did not pass. No horizontal-overflow, browser console, accessibility, light/dark, mobile, reduced-motion, authentication, creator, admin, or Supabase runtime checks can be inferred from build success.
- **Actual runtime logs.** `/var/task/middleware.js`, `serverless-middleware`, `nodejs26.x`, generated first line `import { NextResponse } from 'next/server';`, then `SyntaxError: Cannot use import statement outside a module`; Node warning requests `"type": "module"` or `.mjs`; application exits with code 1. No application route logs are reached.
- **Investigations that did not resolve runtime**, without shipping their changes: repo-wide `"type": "module"`, `next/server.js`, explicit relative ESM + `extensionAlias`, removing `@/`, self-contained session middleware, matcher restriction, minimal `middleware`, Node middleware `config.runtime = 'nodejs'`, `experimental.nodeMiddleware`, removing middleware (in a separate test, rendered checks then failed `NOT_FOUND`; final repo restores middleware), and CJS/ESM generated-output inspection. Failed experiments were reverted. Under type module, a separate failure progressed to `@/lib`, then `No exports found in module`, but no tested configuration satisfied rendered + forbidden-error checks. Failed builds were not represented as successes.
- **Local repo checks not completed in this environment.** `npm run lint`, `npm run typecheck`, `npm run build`, and test execution (no test script exists in `package.json`) were not runnable locally because `node_modules` is incomplete. Repeated `npm ci` / `npm ci --prefer-offline` / alternate-cache attempts timed out; cancelled installs left `node_modules` partial. **Vercel's remote checks passed**, but that is not a substitute for local checks or runtime success. No packages or lockfile entries were changed by the failed local restoration attempts.
- **Connected QA not completed:** no Supabase restoration, schema/RLS/data inspection, additive migration staging/application, production/staging environment, verified admin/creator roles, real auth session, licensed media, contact/email, or production verification. No Supabase project was created or modified.

## Root cause status

The immediate verified blocker is **Vercel-generated `/var/task/middleware.js` failing to load as ESM/CJS-compatible output before application middleware runs**. Remote Next.js lint/typecheck/build and app route generation succeed; runtime rendering is blocked. No unsupported Next.js 15.5 `nodeMiddleware`, `proxy`, generated-output patch, secret change, production deployment, or known-broken shipping claim is made.

## Remaining blockers

1. **Resolve generated middleware packaging/runtime** with supported Next.js `15.5.29` + Vercel output inspection; preserve session refresh, route protection, security headers, matcher, Supabase auth behavior, `X-Zimflix-Backend`, and no secret exposure; prove rendered `Zimflix`, forbidden errors absent, `/`, `/platform`, `/study`, `/creators`, `/about`, `/faq`, `/updates`, `/login`, `/admin`, protected `/admin/waitlist/export`, `/study/lesson/[slug]`, `/creator`, and server-side denial for anonymous/unauthorized users. Re-run local checks with restored dependencies + remote checks + runtime + mobile/light/dark/accessibility/reduced-motion checks.
2. **Repository access:** pushed to personal `fork`, not `origin`; `kayslameck5/zimflix` pull-only; original `docs/HYPERAGENT_HANDOFF` complete ZIP not supplied; no `origin/main`, PR, or production permission.
3. **Supabase:** `vqsulwwcrirxbymdhdul.supabase.co` unreachable/inactive in prior checks; no real `waitlist_signups`, RLS, grants, triggers, data, auth, admin/creator roles, or existing policy names inspected. Proposed `supabase/migrations/202612100001_platform_core.sql` remains **additive and unapplied**; preserve `waitlist_signups`, existing data, RLS, history. Original `supabase/migrations/202611190001_create_waitlist.sql` remains.
4. **Backend/env:** `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_EMAILS`, verified admin/creator, `SITE_URL`, verified domain/email, `Resend`, webhook secret/config, contact inbox, contact delivery, consent/rate-limit/retention/unsubscribe workflows, matching generated DB types, and connected staging remain unverified. Service-role, email, webhook secrets stay server-only.
5. **Content + product scope:** no verified licensed titles/shorts/music/podcasts/sports/artwork/captions/transcripts/audio, CDN/DRM/signed delivery/transcoding, real HLS/progressive assets, creator uploads/publishing/moderation/analytics/payouts, verified Study syllabus versions/resources/exam-board permissions, chiShona/isiNdebele native review, commerce/sellers/stock/prices/payments/orders/returns/taxes/fulfilment/disputes, checkout, virtual gifts, data zero-rating, telecom deals, ads, revenue, users, testimonials, partners, launch dates, app-store apps, legal/privacy/security/accessibility review, or public-launch approval.
6. **Production:** no production deployment; explicit production approval, successful preview + staging runtime verification, review, and security/legal readiness are required. No `vercel deploy --prod`, `git push main`, force-push, irreversible action, credential change, or migration was performed.

## Security notes

- Failed diagnostic instrumentation printed only sanitized output except one accidental raw inspection of Next's ephemeral generated `middleware-manifest` keys in a temporary terminal check; generated key values were not committed, shared in this report, or intentionally persisted. Temporary local output/log files created for diagnostics were removed. **No secrets were added to source, Git commits, Vercel environment, or deployment outputs intentionally.**
- No `.env.local`, `.vercel`, generated `.next`, scratch output, test screenshots, generated test data, or temporary diagnostic source is committed.
- Application source retains server-side `requireAdminViewer`, `requireCreatorViewer`, app-level session checks, admin `waitlist` server checks, protected Study routing, and no client-only authorization claim. These checks cannot be exercised because generated middleware currently blocks rendering; independent protected API checks remain implemented but connected authorization testing is pending.
- Original `waitlist_signups`, insert-only anonymous permissions, duplicate handling intent, existing RLS, repository history, approved Zimflix v1.3 assets, gold Zimbabwe Bird artwork, brand tokens, light/dark/system theme, reduced motion, honest unavailable/empty states, and truthful pre-launch boundaries remain intact; no copy feature was converted into a live claim.
