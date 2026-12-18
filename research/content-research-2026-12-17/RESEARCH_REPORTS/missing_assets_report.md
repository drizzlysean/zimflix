# Missing Assets and Gaps Report

Date: 2026-12-17.

## Content not found or not verifiable

| Item | Status |
|---|---|
| Insiswa (series) | Not found on YouTube or in searched sources. No record invented. |
| Wenera / Viva Wenera full episodes | Not found; ZBC's channel publishes promos and trailers. Third-party compilations exist but are unlicensed. |
| Studio 263 complete run | Only a handful of episodes are on `@studio2636`. |
| Mai Titi official channel | Not verified; only third-party media clips. |
| Tocky Vibes, Nutty O, Freeman HKD, Master H, Seh Calaz, Poptain, Qounfuzed channel handles | Search provider returned channel names but not handles, so channel URLs are blank rather than guessed. |
| Feature-film posters | Only Neria and Cook Off had usable Wikipedia poster files. Most Zimbabwean films have no accessible official poster in the sources searched. |
| Artist photographs | Only 4 personalities had Wikimedia Commons photos. The rest depend on channel avatars where public. |
| Instagram / Facebook / TikTok profiles | Left blank unless exposed by the creator's own channel page. No handle was guessed. |
| Subscriber counts | Not captured; left empty in `channels.csv`. |
| Full social links for actors/filmmakers | Not collected; most do not have a public YouTube channel to derive them from. |

## Metadata gaps in the catalogue

- Release dates and view counts for music videos are recorded as observed relative text ("3 years ago", observed 2026-12-17), not converted to exact dates.
- Film data beyond title and year (director, synopsis, duration) is only filled where a Wikipedia article confirmed it.
- No season/episode numbering was asserted for series where the upload titles do not state it.
- `language` is mostly blank: no source verified the language per item. Zimbabwean productions commonly use Shona, Ndebele or English, but that was not claimed without evidence.

## Asset retrieval (download pass)

Final result: **284 asset records, 278 files downloaded, 6 failed.**

- 186 video thumbnails (every YouTube-linked content record)
- 49 channel avatars
- 40 channel banners
- 4 portrait/profile photos (Wikimedia Commons)
- 2 film posters (Wikimedia Commons/Wikipedia)
- 3 retry records for the failed Wikimedia files

The 6 failures are the Tsitsi Dangarembga portrait and the Neria and Cook Off posters, plus their three retries: `upload.wikimedia.org` refused those specific files in this environment. All YouTube thumbnails, avatars and banners succeeded.

Nothing is reported as downloaded unless the file exists on disk. Per-file provenance is in `DATABASE/media_assets.csv` and `MANIFEST/downloaded_assets.json`; failures are in `MANIFEST/failed_downloads.csv`.

