# Content Access Report

Date: 2026-12-17.

## Access taxonomy used

| Access class | Meaning in the catalogue |
|---|---|
| `official_youtube_video` | Public video on a channel that belongs to the artist or programme |
| `label_channel` | Public video on a record label's channel |
| `collaborator_channel` | Public video on a collaborator's channel |
| `third_party_channel` / `youtube_public_third_party` | Public video uploaded by someone other than the artist or label |
| `authorized_streaming_platform` | Licensed streaming (Cook Off on Netflix) |
| `rental_or_purchase_platform` | Rental/purchase, where identified |
| `rights_holder_contact_required` | No verified public access; rights holder must be approached |
| `access_unavailable_or_unverified` | Nothing verified |

## What was established

- **186 records have a verified YouTube video ID** and a direct `https://www.youtube.com/watch?v=...` link. These are the only direct links in the dataset that were machine-verified.
- **Cook Off** is the one record with a confirmed licensed streaming outlet (Netflix, since 2020, per BBC and The Guardian reporting). The direct Netflix title URL was not captured, so the link field is blank; it is marked `paid`, login required.
- **Most feature films have no verified direct link.** They are marked `rights_holder_contact_required` or `access_unavailable_or_unverified`. This is deliberate: guessing an unofficial upload would be worse than an empty field.
- **Three film-related YouTube links** exist but are unverified uploads: *More Time* (51wkGfeai44), *Tete B* (Ym3uZUyFms8), *Gonarezhou* trailer (LE5H5cly-kk). Their rights status is unknown.
- **Wenera / Viva Wenera** full episodes were not found; only ZBC promos, trailers and third-party compilations.
- **Insiswa** was not found at all.

## Embedding vs licensing

A public YouTube video is **not** automatically available for downloading or redistribution.

- **Can legally be embedded (platform-wise):** 186 YouTube records are *candidates* for the official YouTube embed. Per-video embed settings were not individually verified (`embed_supported = unknown`), and embedding is not a distribution licence.
- **Potentially licensable:** artist channels, label channels and series producers (ZBC, Estate Blues, Chipo the Gift producers). These need direct negotiation.
- **Publicly accessible but permission required for redistribution:** third-party uploads, compilations, movie uploads with unknown rights.
- **Confirmed distribution permission:** none. No rights holder has granted Zimflix anything in this dataset.

## Practical next steps

1. Contact rights holders for the priority films: Joe Njagu (Tete B, Ngoda), Tomas Brickhill (Cook Off), Sydney Taivavashe (Gonarezhou), the Neria/Yellow Card/Everyone's Child/Flame estates and producers.
2. Approach ZBC and Estate Blues for series licensing; ask about Wenera archives.
3. For music, work through labels and distributors (Chillspot, Samanyanga Sounds, VEVO channels) and with artists' management for the official channels.
4. Use YouTube embeds only where the uploader enabled embedding, and keep a per-video check in the CMS.
5. Never download or re-host video/audio without written permission.
