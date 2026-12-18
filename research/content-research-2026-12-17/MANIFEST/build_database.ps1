$ErrorActionPreference = 'Stop'
$base = 'C:\Users\MRSEANNYAKUTIRA\Downloads\Zimflix_Launch_Site_Source_v1\ZIMFLIX_CONTENT_RESEARCH'
$db = Join-Path $base 'DATABASE'
$frag = Join-Path $db '_fragments'
$frags = @(
  (Join-Path $frag 'content_music_1.csv'),
  (Join-Path $frag 'content_music_2.csv'),
  (Join-Path $frag 'content_music_3.csv'),
  (Join-Path $frag 'content_music_4.csv'),
  (Join-Path $frag 'content_films_1.csv'),
  (Join-Path $frag 'content_films_2.csv'),
  (Join-Path $frag 'content_series.csv'),
  (Join-Path $frag 'content_podcasts.csv'),
  (Join-Path $frag 'content_comedy.csv')
)
$all = @()
foreach ($f in $frags) {
  if (-not (Test-Path $f)) { throw "Missing fragment: $f" }
  $all += Import-Csv -Path $f -Encoding UTF8
}
$all | Export-Csv -Path (Join-Path $db 'content_catalog.csv') -NoTypeInformation -Encoding UTF8
Write-Output ('content_catalog rows=' + $all.Count)

# channels.csv derived from every distinct YouTube channel in the catalogue
$ch = @()
$seen = @{}
$n = 1
foreach ($r in $all) {
  if ([string]::IsNullOrWhiteSpace($r.youtube_channel)) { continue }
  $key = $r.youtube_channel
  if ($seen.ContainsKey($key)) { continue }
  $seen[$key] = $true
  $cat = $r.category
  $type = switch -Wildcard ($cat) { 'Music' { 'artist_or_label' } 'Series' { 'series_producer' } 'Podcasts' { 'podcast_channel' } 'Comedy*' { 'creator' } default { 'media' } }
  $owner = if ($cat -eq 'Music') { $r.creator_or_artist } else { '' }
  $ch += [PSCustomObject][ordered]@{
    channel_id = ('ZF-CH-{0:D3}' -f $n)
    channel_name = $r.youtube_channel
    channel_type = $type
    platform = 'YouTube'
    channel_url = $r.youtube_channel_url
    owner_or_creator = $owner
    subscriber_count = ''
    profile_image_url = ''
    banner_url = ''
    country = 'Zimbabwe'
    primary_language = ''
    content_categories = $cat
    verification_status = if ($r.youtube_channel_url) { 'HIGH' } else { 'MEDIUM' }
    research_date = '2026-12-17'
  }
  $n++
}
$ch | Export-Csv -Path (Join-Path $db 'channels.csv') -NoTypeInformation -Encoding UTF8
Write-Output ('channels rows=' + $ch.Count)

# sources_and_rights.csv, one provenance row per content record
$src = @()
$m = 1
foreach ($r in $all) {
  $url = if ($r.source_url) { $r.source_url } elseif ($r.direct_access_url) { $r.direct_access_url } else { '' }
  $stype = if ($r.youtube_video_id) { 'YouTube' } elseif ($url -match 'wikipedia') { 'Wikipedia' } elseif ($url -match 'imdb') { 'IMDb' } elseif ($url) { 'Web' } else { 'None recorded' }
  $pub = if ($r.youtube_video_id) { $r.youtube_channel } elseif ($stype -eq 'Wikipedia') { 'Wikipedia (Wikimedia Foundation)' } elseif ($stype -eq 'IMDb') { 'IMDb' } else { '' }
  $perm = if ($r.licensing_status -match 'not_licensed') { 'Public YouTube page; embedding via YouTube only; no download or redistribution permission confirmed' } elseif ($r.licensing_status -match 'no_permission') { 'Publicly accessible; no permission confirmed; do not redistribute' } else { 'Rights holder contact required; no permission confirmed' }
  $src += [PSCustomObject][ordered]@{
    source_id = ('ZF-SRC-{0:D4}' -f $m)
    associated_record_id = $r.content_id
    source_url = $url
    source_type = $stype
    publisher = $pub
    rights_holder = ''
    usage_permissions = $perm
    attribution_requirements = 'Keep original title, channel and URL; verify licence before any commercial use'
    contact_information = ''
    verification_notes = ('verification=' + $r.verification_status + '; licensing=' + $r.licensing_status)
    research_date = '2026-12-17'
  }
  $m++
}
$src | Export-Csv -Path (Join-Path $db 'sources_and_rights.csv') -NoTypeInformation -Encoding UTF8
Write-Output ('sources rows=' + $src.Count)

# JSON mirrors
$all | ConvertTo-Json -Depth 5 | Out-File -FilePath (Join-Path $db 'content_catalog.json') -Encoding UTF8
$pers = Import-Csv -Path (Join-Path $db 'personalities.csv') -Encoding UTF8
$pers | ConvertTo-Json -Depth 5 | Out-File -FilePath (Join-Path $db 'personalities.json') -Encoding UTF8
Write-Output ('personalities rows=' + $pers.Count)

# summary counts for the final report
$byType = $all | Group-Object content_type | Sort-Object Count -Descending
$byCat = $all | Group-Object category | Sort-Object Count -Descending
$byType | ForEach-Object { Write-Output ('TYPE ' + $_.Name + '=' + $_.Count) }
$byCat | ForEach-Object { Write-Output ('CAT ' + $_.Name + '=' + $_.Count) }
$withYt = ($all | Where-Object { $_.youtube_video_id }).Count
Write-Output ('with_youtube_id=' + $withYt)
