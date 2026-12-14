# App distribution

**Date:** 12 December 2026

## Implemented on the website

| Surface | Path | Behaviour |
|---|---|---|
| Download page | `/download` | Device-aware Android / iOS / desktop experience, release metadata, installation steps |
| Android endpoint | `/download/android` | 302 redirect to the latest published APK asset, or an honest 503 page |
| Version API | `/api/app-version` | JSON release metadata for the Android update check |
| CTA | header, mobile menu, homepage hero, footer | “Try our app”; Android goes straight to `/download/android`, iOS to `/download#ios`, desktop to `/download` |

Components:

- `components/download/app-download-cta.tsx` — device-aware CTA.
- `components/download/app-download.tsx` — download experience.
- `lib/device-platform.ts` — browser platform detection.
- `lib/releases/android-release.ts` — server-only GitHub release resolver.
- `app/download.css` — styling.

## Release contract

The resolver reads GitHub Releases for `GITHUB_RELEASES_REPO` (default `drizzlysean/zimflix-mobile`). Only releases that are:

- not drafts,
- not prereleases,
- have an asset named **`zimflix-android.apk`**, and
- have a parseable asset named **`zimflix-android-release.json`**
  with a semver `version` and an integer `versionCode`

are offered. The APK URL always comes from the actual APK asset. No version is guessed.

`zimflix-android-release.json` should contain:

```json
{
  "version": "1.0.1",
  "versionCode": 2,
  "platform": "android",
  "releaseDate": "2026-12-12",
  "downloadUrl": "https://github.com/.../zimflix-android.apk",
  "releaseNotesUrl": "https://github.com/.../releases/tag/android-v1.0.1",
  "sha256": "<actual APK sha256>",
  "minimumSupportedVersion": "1.0.0"
}
```

Values above are illustrative only. The release workflow must generate them from the real APK.

## Configuration

| Variable | Scope | Purpose |
|---|---|---|
| `GITHUB_RELEASES_REPO` | server | `owner/repo` holding Android releases; defaults to `drizzlysean/zimflix-mobile` |
| `GITHUB_RELEASES_TOKEN` | server only | Optional read token if the releases repository is private. Never expose with `NEXT_PUBLIC_`. |

Responses are cached for 300 seconds (`revalidate` / `s-maxage`), limiting GitHub API calls. `/download/android` is a 503 with `Retry-After` when no valid release exists. `/api/app-version` returns `available: false` with `not-published`, `invalid-release` or `feed-unavailable`.

## Device behaviour

- **Android:** download CTA points to `/download/android`; no iOS or desktop binary is offered.
- **iOS:** “Zimflix for iOS is coming soon.” plus a launch-updates link. An APK is never offered to iOS.
- **Desktop:** direct APK link (when a release exists), page-link copy action and instructions to open the page on a phone. A QR code was **not** added because no QR dependency is present and the repository cannot install one in this environment; the copy-link action is the implemented desktop option.

## Verified

- `/download` renders HTTP 200 with the unavailable release state.
- `/download/android` returns HTTP 503 with no fabricated version when no release exists.
- `/api/app-version` returns `{"available":false,"platform":"android","status":"not-published"}`.
- `/` renders “Try our app” and both continuous carousels.
- Vercel remote lint, typecheck and production build (48 routes) pass.

## Mobile pipeline status (14 December 2026)

The mobile application lives in the separate public `drizzlysean/zimflix-mobile` repository (Expo SDK 58 / React Native 0.88; EAS project `224dda87-a144-4c12-9060-daaa7f722cff`). Its history was not merged into the website repository.

Implemented there:

- EAS profiles `development`, `preview`, `production` (AAB) and `production-apk` (signed APK).
- `.github/workflows/android-release.yml` triggered by qualifying pushes to `main` or manual dispatch.
- EAS remote versionCode assignment, monotonicity enforcement, APK download as `zimflix-android.apk`, signature/package/version verification with Android build tools, SHA-256, and `zimflix-android-release.json` publication in a GitHub Release.
- A job guard on the repository variable `ANDROID_RELEASE_ENABLED`; the latest run is correctly **skipped**.

Not yet done:

- `EXPO_TOKEN` is not configured, so no release workflow has run successfully.
- No APK has been published to GitHub Releases. The website correctly reports unavailable.
- The EAS signing identity is managed in Expo cloud; it was not independently inspected here, and update-over-install has not been re-tested for the new release.
- QR code generation is not implemented; desktop offers a direct link and copy-link action.

Required from the project owner:

1. Add `EXPO_TOKEN` as a `drizzlysean/zimflix-mobile` repository secret.
2. Set the repository variable `ANDROID_RELEASE_ENABLED=true` when ready.
3. Sign in to Supabase in the browser if you want dashboard-based QA user creation; otherwise the server-only service-role key is already in Vercel Production.
4. The shared backend is `vqsulwwcrirxbymdhdul`.
