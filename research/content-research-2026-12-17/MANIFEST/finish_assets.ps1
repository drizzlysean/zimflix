$ErrorActionPreference = 'Continue'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$base = 'C:\Users\MRSEANNYAKUTIRA\Downloads\Zimflix_Launch_Site_Source_v1\ZIMFLIX_CONTENT_RESEARCH'
$db = Join-Path $base 'DATABASE'
$ma = Join-Path $base 'MEDIA_ASSETS'
$ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36'
$dirs = @('FILMS\POSTERS','FILMS\BANNERS','SERIES\POSTERS','SERIES\BANNERS','MUSIC\ALBUM_COVERS','MUSIC\VIDEO_THUMBNAILS','MUSIC\ARTIST_PHOTOS','PODCASTS\PODCAST_COVERS','PODCASTS\EPISODE_THUMBNAILS','PODCASTS\HOST_PHOTOS','CREATORS\PROFILE_PHOTOS','CREATORS\CHANNEL_AVATARS','CREATORS\CHANNEL_BANNERS','CREATORS\VIDEO_THUMBNAILS','SPORTS\TEAM_PHOTOS','SPORTS\ATHLETE_PHOTOS','STUDY\EDUCATION_THUMBNAILS','STUDY\EDUCATOR_PHOTOS','MARKET\BRAND_PHOTOS','MARKET\PRODUCT_IMAGES')
foreach ($d in $dirs) { New-Item -ItemType Directory -Force -Path (Join-Path $ma $d) | Out-Null }
$content = Import-Csv -Path (Join-Path $db 'content_catalog.csv') -Encoding UTF8
$channels = Import-Csv -Path (Join-Path $db 'channels.csv') -Encoding UTF8
$pers = Import-Csv -Path (Join-Path $db 'personalities.csv') -Encoding UTF8
$assets = New-Object System.Collections.Generic.List[object]
$downloaded = New-Object System.Collections.Generic.List[object]
$failed = New-Object System.Collections.Generic.List[object]
$sources = New-Object System.Collections.Generic.List[object]
$counter = 0
function Next-AssetId { $script:counter++; return ('ZF-AS-{0:D4}' -f $script:counter) }
function Save-File($url, $dest) { try { Invoke-WebRequest -Uri $url -OutFile $dest -UseBasicParsing -UserAgent $ua -TimeoutSec 40; return $true } catch { return $false } }
function Add-Asset($cid, $personId, $type, $file, $url, $site, $w, $h, $lic, $ok, $size, $folder) {
  $aid = Next-AssetId
  $script:assets.Add([PSCustomObject][ordered]@{ asset_id = $aid; associated_content_id = $cid; associated_personality_id = $personId; asset_type = $type; filename = $file; original_url = $url; source_website = $site; width = $w; height = $h; format = 'jpg'; file_size = $size; rights_holder = ''; licensing_status = $lic; attribution_required = 'unknown'; commercial_use_allowed = 'unknown'; download_status = if ($ok) { 'downloaded' } else { 'failed' } })
  if ($ok) { $script:downloaded.Add([PSCustomObject][ordered]@{ asset_id = $aid; file = $folder + '\' + $file; original_url = $url; bytes = $size; downloaded_at = (Get-Date).ToString('s') }) } else { $script:failed.Add([PSCustomObject][ordered]@{ original_url = $url; reason = 'download failed'; record_id = if ($cid) { $cid } else { $personId } }) }
}
# 1) video thumbnails
foreach ($r in $content) {
  if ([string]::IsNullOrWhiteSpace($r.youtube_video_id)) { continue }
  $sub = switch -Wildcard ($r.category) { 'Music' { 'MUSIC\VIDEO_THUMBNAILS' } 'Series' { 'SERIES\BANNERS' } 'Podcasts' { 'PODCASTS\EPISODE_THUMBNAILS' } 'Comedy*' { 'CREATORS\VIDEO_THUMBNAILS' } 'Films' { 'FILMS\BANNERS' } default { 'CREATORS\VIDEO_THUMBNAILS' } }
  $file = $r.content_id + '_' + $r.youtube_video_id + '.jpg'
  $dest = Join-Path (Join-Path $ma $sub) $file
  $id = $r.youtube_video_id; $ok = $false; $url = ''; $w = ''; $h = ''
  if (-not (Test-Path $dest)) {
    $u1 = "https://i.ytimg.com/vi/$id/maxresdefault.jpg"
    if (Save-File $u1 $dest) { $ok = $true; $url = $u1; $w = 1280; $h = 720 }
    else { $u2 = "https://i.ytimg.com/vi/$id/hqdefault.jpg"; if (Save-File $u2 $dest) { $ok = $true; $url = $u2; $w = 480; $h = 360 } }
  } else { $ok = $true; $url = "https://i.ytimg.com/vi/$id/hqdefault.jpg" }
  $size = if (Test-Path $dest) { (Get-Item $dest).Length } else { '' }
  Add-Asset $r.content_id '' 'video_thumbnail' $file $url 'YouTube' $w $h $r.licensing_status $ok $size $sub
  $sources.Add([PSCustomObject][ordered]@{ record_id = $r.content_id; source_url = $r.source_url; asset_url = $url; local_path = if ($ok) { $sub + '\' + $file } else { '' }; status = if ($ok) { 'downloaded' } else { 'failed' } })
  Start-Sleep -Milliseconds 100
}
Write-Output ('thumbnails downloaded=' + $downloaded.Count + ' failed=' + $failed.Count)
# 2) channel avatars/banners from URLs recorded in channels.csv
$chN = 0
foreach ($c in $channels) {
  if ([string]::IsNullOrWhiteSpace($c.channel_url)) { continue }
  $safe = ($c.channel_name -replace '[^A-Za-z0-9_.-]', '_'); if ($safe.Length -gt 60) { $safe = $safe.Substring(0, 60) }
  $pid2 = ''; foreach ($p in $pers) { if ($p.youtube_url -and $p.youtube_url -eq $c.channel_url) { $pid2 = $p.personality_id; break } }
  if ($c.profile_image_url) {
    $file = $safe + '.jpg'; $dest = Join-Path (Join-Path $ma 'CREATORS\CHANNEL_AVATARS') $file
    $ok = if (Test-Path $dest) { $true } else { Save-File $c.profile_image_url $dest }
    $size = if (Test-Path $dest) { (Get-Item $dest).Length } else { '' }
    Add-Asset '' $pid2 'channel_avatar' $file $c.profile_image_url 'YouTube' '' '' 'unknown_no_permission_confirmed' $ok $size 'CREATORS\CHANNEL_AVATARS'
    $chN++
  }
  if ($c.banner_url) {
    $file = $safe + '_banner.jpg'; $dest = Join-Path (Join-Path $ma 'CREATORS\CHANNEL_BANNERS') $file
    $ok = if (Test-Path $dest) { $true } else { Save-File $c.banner_url $dest }
    $size = if (Test-Path $dest) { (Get-Item $dest).Length } else { '' }
    Add-Asset '' $pid2 'channel_banner' $file $c.banner_url 'YouTube' '' '' 'unknown_no_permission_confirmed' $ok $size 'CREATORS\CHANNEL_BANNERS'
    $chN++
  }
  Start-Sleep -Milliseconds 150
}
Write-Output ('channel images processed=' + $chN)
# 3) Wikipedia/Wikimedia images
$wiki = @(
  @('personality','ZF-PER-001','https://upload.wikimedia.org/wikipedia/commons/2/27/Winky_D.jpg','CREATORS\PROFILE_PHOTOS','winky_d.jpg','research_only_verify_licence'),
  @('personality','ZF-PER-004','https://upload.wikimedia.org/wikipedia/commons/1/16/Oliver_Mtukudzi.jpg','MUSIC\ARTIST_PHOTOS','oliver_mtukudzi.jpg','research_only_verify_licence'),
  @('personality','ZF-PER-030','https://upload.wikimedia.org/wikipedia/commons/6/6e/Tsitsi_Dangarembga_2006-11.jpg','CREATORS\PROFILE_PHOTOS','tsitsi_dangarembga.jpg','research_only_verify_licence'),
  @('personality','ZF-PER-033','https://upload.wikimedia.org/wikipedia/commons/a/a4/Lucian_Msamati_%282010%29_headshot.jpg','CREATORS\PROFILE_PHOTOS','lucian_msamati.jpg','research_only_verify_licence'),
  @('content','ZF-FIL-001','https://upload.wikimedia.org/wikipedia/en/0/00/Neria_poster.jpg','FILMS\POSTERS','neria_poster.jpg','research_only_copyright_poster'),
  @('content','ZF-FIL-007','https://upload.wikimedia.org/wikipedia/en/e/e5/Cook-off-south-african-movie-poster-md.jpg','FILMS\POSTERS','cook_off_poster.jpg','research_only_copyright_poster')
)
foreach ($w in $wiki) {
  $dest = Join-Path (Join-Path $ma $w[3]) $w[4]
  $ok = if (Test-Path $dest) { $true } else { Save-File $w[2] $dest }
  $size = if (Test-Path $dest) { (Get-Item $dest).Length } else { '' }
  $cid = ''; $pid3 = ''; $atype = 'profile_photo'
  if ($w[0] -eq 'content') { $cid = $w[1]; $atype = 'film_poster' } else { $pid3 = $w[1] }
  Add-Asset $cid $pid3 $atype $w[4] $w[2] 'Wikipedia/Wikimedia Commons' '' '' $w[5] $ok $size $w[3]
}
# update personalities local image paths
foreach ($p in $pers) {
  if ($p.youtube_url) {
    $chan = $channels | Where-Object { $_.channel_url -eq $p.youtube_url } | Select-Object -First 1
    if ($chan) {
      $safe = ($chan.channel_name -replace '[^A-Za-z0-9_.-]', '_'); if ($safe.Length -gt 60) { $safe = $safe.Substring(0, 60) }
      if (Test-Path (Join-Path (Join-Path $ma 'CREATORS\CHANNEL_AVATARS') ($safe + '.jpg'))) { $p.local_image_path = 'MEDIA_ASSETS\CREATORS\CHANNEL_AVATARS\' + $safe + '.jpg' }
    }
  }
}
$pers | Export-Csv -Path (Join-Path $db 'personalities.csv') -NoTypeInformation -Encoding UTF8
$pers | ConvertTo-Json -Depth 5 | Out-File -FilePath (Join-Path $db 'personalities.json') -Encoding UTF8
$assets | Export-Csv -Path (Join-Path $db 'media_assets.csv') -NoTypeInformation -Encoding UTF8
$downloaded | ConvertTo-Json -Depth 4 | Out-File -FilePath (Join-Path $base 'MANIFEST\downloaded_assets.json') -Encoding UTF8
$failed | Export-Csv -Path (Join-Path $base 'MANIFEST\failed_downloads.csv') -NoTypeInformation -Encoding UTF8
$sources | Export-Csv -Path (Join-Path $base 'MANIFEST\source_manifest.csv') -NoTypeInformation -Encoding UTF8
Write-Output ('ASSETS total=' + $assets.Count + ' downloaded=' + $downloaded.Count + ' failed=' + $failed.Count)
