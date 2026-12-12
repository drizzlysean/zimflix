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

The resolver reads GitHub Releases for `GITHUB_RELEASES_REPO` (default `kayslameck5/zimflix`). Only releases that are:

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
| `GITHUB_RELEASES_REPO` | server | `owner/repo` holding Android releases; defaults to `kayslameck5/zimflix` |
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

## Not implemented / blocked

The following require the actual mobile application, which is **not in this repository** (`kayslameck5/zimflix` contains only AGENTS/README/docs/prompts on `main`):

- Expo/React Native audit and Supabase mobile integration.
- Android release build (Gradle or EAS).
- Persistent signing identity and APK signature verification.
- `.github/workflows/android-release.yml`, versionCode incrementing, GitHub Release publication and APK verification.
- Real APK installation and update-over-install testing.
- QR code generation.

Required from the project owner:

1. Exact location/repository of the Expo/React Native application.
2. Approval and secure provisioning of the Android signing identity if none exists.
3. Confirmation of the public releases repository (or a secure private distribution design).
4. Supabase dashboard access for the shared backend.
