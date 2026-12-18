# ZIMFLIX CONTENT RESEARCH

Research database of Zimbabwean entertainment content, creators and media assets prepared for Zimflix.

- **Research date:** 2026-12-17
- **Scope:** content discovery, creator directory, access and rights mapping, asset acquisition, database preparation
- **Status:** research dataset. Nothing here is cleared for commercial use unless the rights columns say so.

## What is in this archive

| Dataset | Rows | Notes |
|---|---|---|
| `DATABASE/content_catalog.csv` | 290 | Films, series episodes, music videos, podcasts, comedy/digital |
| `DATABASE/personalities.csv` | 59 | Artists, actors, filmmakers, creators, podcasters |
| `DATABASE/channels.csv` | 70 | Distinct YouTube channels derived from the catalogue |
| `DATABASE/media_assets.csv` | 284 | Every retrieved asset with provenance (278 downloaded) |
| `DATABASE/sources_and_rights.csv` | 290 | One provenance/rights row per content record |

Content breakdown: **108 films, 113 music videos, 29 series episodes, 19 podcast episodes, 21 comedy/digital videos**.

## Sources and method

- Film titles and years: Wikipedia's *List of Zimbabwean films* and *Cinema of Zimbabwe*; individual film articles via the Wikipedia REST summary API for the ten priority titles.
- YouTube content: YouTube's own search results through the `youtube-com` provider (video ID, title, channel, duration, view count). IDs, titles and channels are therefore machine-verified against YouTube, not guessed.
- Creator biographies: Wikipedia summary extracts where an article exists; otherwise a minimal factual note ("YouTube channel X observed on 2026-12-17") rather than an invented biography.
- Images: official YouTube thumbnail endpoints (`i.ytimg.com`), channel-page avatars/banners where public, and Wikimedia Commons/Wikipedia images. Every asset keeps its original URL in `media_assets.csv` and `MANIFEST/downloaded_assets.json`.

Nothing was scraped from private accounts. No AI-generated faces or recreated posters are used.

## Verification levels

- **HIGH** - confirmed on an official source (YouTube's own listing, Wikipedia article, named director credit).
- **MEDIUM** - listed by a reliable secondary source but details (year, channel ownership, rights) not independently confirmed.
- **LOW** - insufficient verification. Rows at this level were deliberately kept out of the catalogue.

Known discrepancies are recorded in the `notes` column (for example *Neria* is 1993 per its article but 1991 in some other sources; *Everyone's Child* is 1995 per its article but 1996 on the list page).

## Access and rights - read this first

Public availability is **not** a distribution licence.

- YouTube items: embeddable through YouTube's player only. Downloading or re-uploading them requires permission from the rights holder.
- Third-party uploads: no permission confirmed. Do not treat as licensed.
- Films: most have no verified streaming link. Rights-holder contact is required.
- Images: YouTube thumbnails, channel art, Wikipedia posters and Commons photos remain under their owners' rights. They are stored here for research and must be licensed or replaced before commercial publication.

See `RESEARCH_REPORTS/rights_and_licensing_report.md`.

## Importing into Supabase

The CSVs map 1:1 to tables. Suggested path:

1. Create tables with the exact CSV column names (all `text` is a safe start; convert `release_year`, `season_count`, `episode_count` to `integer`, `research_date` to `date`, `file_size` to `bigint`).
2. Use Supabase's Table Editor CSV import, or `psql \copy content_catalog FROM 'content_catalog.csv' CSV HEADER`.
3. Load in dependency order: `channels` -> `personalities` -> `content_catalog` -> `media_assets` -> `sources_and_rights`.
4. Add a unique constraint on the natural keys (`content_id`, `personality_id`, `channel_id`, `asset_id`, `source_id`) and use `ON CONFLICT DO NOTHING` for idempotent re-imports.
5. Upload the files under `MEDIA_ASSETS/` to a private Supabase Storage bucket; keep the relative path in `media_assets.filename` and join on `asset_id`.
6. Enable RLS on every table. Anonymous clients should at most read published catalogue rows; admin writes stay behind an authenticated admin role. Service-role keys never belong in client code.
7. `content_catalog.json` and `personalities.json` mirror the CSVs for seed scripts or `supabase-js` inserts.

## Reproducing

The PowerShell scripts in `MANIFEST/` are the build pipeline: `build_films.ps1`, `build_screen_media.ps1`, `build_personalities.ps1`, `build_database.ps1`, `fetch_assets.ps1`, `make_zip.ps1`. Source fragments are kept under `MANIFEST/fragments/` after packaging.
