$ErrorActionPreference = 'Continue'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$base = 'C:\Users\MRSEANNYAKUTIRA\Downloads\Zimflix_Launch_Site_Source_v1\ZIMFLIX_CONTENT_RESEARCH'
$db = Join-Path $base 'DATABASE'
$ma = Join-Path $base 'MEDIA_ASSETS'
$dirs = @('FILMS\POSTERS','FILMS\BANNERS','SERIES\POSTERS','SERIES\BANNERS','MUSIC\ALBUM_COVERS','MUSIC\VIDEO_THUMBNAILS','MUSIC\ARTIST_PHOTOS','PODCASTS\PODCAST_COVERS','PODCASTS\EPISODE_THUMBNAILS','PODCASTS\HOST_PHOTOS','CREATORS\PROFILE_PHOTOS','CREATORS\CHANNEL_AVATARS','CREATORS\CHANNEL_BANNERS','CREATORS\VIDEO_THUMBNAILS','SPORTS\TEAM_PHOTOS','SPORTS\ATHLETE_PHOTOS','STUDY\EDUCATION_THUMBNAILS','STUDY\EDUCATOR_PHOTOS','MARKET\BRAND_PHOTOS','MARKET\PRODUCT_IMAGES')
foreach ($d in $dirs) { New-Item -ItemType Directory -Force -Path (Join-Path $ma $d) | Out-Null }
$ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36'
$content = Import-Csv -Path (Join-Path $db 'content_catalog.csv') -Encoding UTF8
$assets = New-Object System.Collections.Generic.List[object]
$downloaded = New-Object System.Collections.Generic.List[object]
$failed = New-Object System.Collections.Generic.List[object]
$sources = New-Object System.Collections.Generic.List[object]
$counter = 0
function Next-AssetId { $script:counter++; return ('ZF-AS-{0:D4}' -f $script:counter) }
function Save-File($url, $dest) {
  try {
    Invoke-WebRequest -Uri $url -OutFile $dest -UseBasicParsing -UserAgent $ua -TimeoutSec 40
    return $true
  } catch { return $false }
}
# 1) YouTube video thumbnails
foreach ($r in $content) {
  if ([string]::IsNullOrWhiteSpace($r.youtube_video_id)) { continue }
  $sub = switch -Wildcard ($r.category) {
    'Music' { 'MUSIC\VIDEO_THUMBNAILS' }
    'Series' { 'SERIES\BANNERS' }
    'Podcasts' { 'PODCASTS\EPISODE_THUMBNAILS' }
    'Comedy*' { 'CREATORS\VIDEO_THUMBNAILS' }
    'Films' { 'FILMS\BANNERS' }
    default { 'CREATORS\VIDEO_THUMBNAILS' }
  }
  $dir = Join-Path $ma $sub
  $file = $r.content_id + '_' + $r.youtube_video_id + '.jpg'
  $dest = Join-Path $dir $file
  $id = $r.youtube_video_id
  $ok = $false; $usedUrl = ''; $w = ''; $h = ''
  if (-not (Test-Path $dest)) {
    $maxUrl = "https://i.ytimg.com/vi/$id/maxresdefault.jpg"
    if (Save-File $maxUrl $dest) { $ok = $true; $usedUrl = $maxUrl; $w = 1280; $h = 720 }
    else {
      $hqUrl = "https://i.ytimg.com/vi/$id/hqdefault.jpg"
      if (Save-File $hqUrl $dest) { $ok = $true; $usedUrl = $hqUrl; $w = 480; $h = 360 }
    }
  } else { $ok = $true; $usedUrl = "https://i.ytimg.com/vi/$id/hqdefault.jpg" }
  $size = if (Test-Path $dest) { (Get-Item $dest).Length } else { '' }
  $aid = Next-AssetId
  $assets.Add([PSCustomObject][ordered]@{ asset_id = $aid; associated_content_id = $r.content_id; associated_personality_id = ''; asset_type = 'video_thumbnail'; filename = $file; original_url = $usedUrl; source_website = 'YouTube'; width = $w; height = $h; format = 'jpg'; file_size = $size; rights_holder = ''; licensing_status = $r.licensing_status; attribution_required = 'unknown'; commercial_use_allowed = 'unknown'; download_status = if ($ok) { 'downloaded' } else { 'failed' } })
  if ($ok) { $downloaded.Add([PSCustomObject][ordered]@{ asset_id = $aid; file = $sub + '\' + $file; original_url = $usedUrl; bytes = $size; downloaded_at = (Get-Date).ToString('s') }); $sources.Add([PSCustomObject][ordered]@{ record_id = $r.content_id; source_url = $r.source_url; asset_url = $usedUrl; local_path = $sub + '\' + $file; status = 'downloaded' }) }
  else { $failed.Add([PSCustomObject][ordered]@{ original_url = "https://i.ytimg.com/vi/$id/maxresdefault.jpg"; reason = 'maxres and hqdefault both failed'; record_id = $r.content_id }); $sources.Add([PSCustomObject][ordered]@{ record_id = $r.content_id; source_url = $r.source_url; asset_url = ''; local_path = ''; status = 'failed' }) }
  Start-Sleep -Milliseconds 120
}
Write-Output ('thumbnails done. downloaded=' + $downloaded.Count + ' failed=' + $failed.Count)

# 2) Channel pages: avatar, banner, social links
$channels = Import-Csv -Path (Join-Path $db 'channels.csv') -Encoding UTF8
$pers = Import-Csv -Path (Join-Path $db 'personalities.csv') -Encoding UTF8
$socialMap = @{}
$chN = 0
foreach ($c in $channels) {
  if ([string]::IsNullOrWhiteSpace($c.channel_url)) { continue }
  $chN++
  $safe = ($c.channel_name -replace '[^A-Za-z0-9_.-]', '_')
  if ($safe.Length -gt 60) { $safe = $safe.Substring(0, 60) }
  $html = ''
  try { $html = (Invoke-WebRequest -Uri $c.channel_url -UseBasicParsing -UserAgent $ua -TimeoutSec 40).Content } catch { Write-Output ('channel page failed: ' + $c.channel_url) }
  if ($html) {
    $avatar = ''
    $m1 = [regex]::Match($html, '<meta property="og:image" content="([^"]+)"')
    if ($m1.Success) { $avatar = $m1.Groups[1].Value }
    $banner = ''
    $m2 = [regex]::Match($html, '(?s)"banner":.{0,3000}?"url":"(https://yt3[^"]+)"')
    if ($m2.Success) { $banner = $m2.Groups[1].Value }
    if ($banner -eq $avatar) { $banner = '' }
    $c.profile_image_url = $avatar
    $c.banner_url = $banner
    if ($avatar) {
      $dest = Join-Path (Join-Path $ma 'CREATORS\CHANNEL_AVATARS') ($safe + '.jpg')
      $ok = Save-File $avatar $dest
      $size = if (Test-Path $dest) { (Get-Item $dest).Length } else { '' }
      $pid2 = ''
      foreach ($p in $pers) { if ($p.youtube_url -and $p.youtube_url -eq $c.channel_url) { $pid2 = $p.personality_id; break } }
      $aid = Next-AssetId
      $assets.Add([PSCustomObject][ordered]@{ asset_id = $aid; associated_content_id = ''; associated_personality_id = $pid2; asset_type = 'channel_avatar'; filename = $safe + '.jpg'; original_url = $avatar; source_website = 'YouTube'; width = ''; height = ''; format = 'jpg'; file_size = $size; rights_holder = ''; licensing_status = 'unknown_no_permission_confirmed'; attribution_required = 'unknown'; commercial_use_allowed = 'unknown'; download_status = if ($ok) { 'downloaded' } else { 'failed' } })
      if ($ok) { $downloaded.Add([PSCustomObject][ordered]@{ asset_id = $aid; file = 'CREATORS\CHANNEL_AVATARS\' + $safe + '.jpg'; original_url = $avatar; bytes = $size; downloaded_at = (Get-Date).ToString('s') }) } else { $failed.Add([PSCustomObject][ordered]@{ original_url = $avatar; reason = 'avatar download failed'; record_id = $c.channel_id }) }
    }
    if ($banner) {
      $dest = Join-Path (Join-Path $ma 'CREATORS\CHANNEL_BANNERS') ($safe + '_banner.jpg')
      $ok = Save-File $banner $dest
      $size = if (Test-Path $dest) { (Get-Item $dest).Length } else { '' }
      $aid = Next-AssetId
      $assets.Add([PSCustomObject][ordered]@{ asset_id = $aid; associated_content_id = ''; associated_personality_id = ''; asset_type = 'channel_banner'; filename = $safe + '_banner.jpg'; original_url = $banner; source_website = 'YouTube'; width = ''; height = ''; format = 'jpg'; file_size = $size; rights_holder = ''; licensing_status = 'unknown_no_permission_confirmed'; attribution_required = 'unknown'; commercial_use_allowed = 'unknown'; download_status = if ($ok) { 'downloaded' } else { 'failed' } })
      if ($ok) { $downloaded.Add([PSCustomObject][ordered]@{ asset_id = $aid; file = 'CREATORS\CHANNEL_BANNERS\' + $safe + '_banner.jpg'; original_url = $banner; bytes = $size; downloaded_at = (Get-Date).ToString('s') }) }
    }
    $socials = [regex]::Matches($html, 'https?://(?:www\.)?(?:instagram|facebook|tiktok)\.com/[A-Za-z0-9_.\-/?=&%]+') | ForEach-Object { $_.Value } | Sort-Object -Unique
    $socialMap[$c.channel_url] = $socials
  }
  $c | Add-Member -NotePropertyName profile_local -NotePropertyValue '' -Force
  Start-Sleep -Milliseconds 400
}
$channels | Select-Object channel_id,channel_name,channel_type,platform,channel_url,owner_or_creator,subscriber_count,profile_image_url,banner_url,country,primary_language,content_categories,verification_status,research_date | Export-Csv -Path (Join-Path $db 'channels.csv') -NoTypeInformation -Encoding UTF8
Write-Output ('channel pages processed=' + $chN)

# update personalities with socials and avatar where available
foreach ($p in $pers) {
  if ($p.youtube_url -and $socialMap.ContainsKey($p.youtube_url)) {
    foreach ($s in $socialMap[$p.youtube_url]) {
      if ($s -match 'instagram\.com' -and -not $p.instagram_url) { $p.instagram_url = $s }
      elseif ($s -match 'facebook\.com' -and -not $p.facebook_url) { $p.facebook_url = $s }
      elseif ($s -match 'tiktok\.com' -and -not $p.tiktok_url) { $p.tiktok_url = $s }
    }
  }
  if ($p.youtube_url) {
    $chan = $channels | Where-Object { $_.channel_url -eq $p.youtube_url } | Select-Object -First 1
    if ($chan) {
      if (-not $p.profile_image_url -and $chan.profile_image_url) { $p.profile_image_url = $chan.profile_image_url }
      if (-not $p.channel_banner_url -and $chan.banner_url) { $p.channel_banner_url = $chan.banner_url }
      $safe = ($chan.channel_name -replace '[^A-Za-z0-9_.-]', '_')
      if ($safe.Length -gt 60) { $safe = $safe.Substring(0, 60) }
      if (-not $p.local_image_path -and (Test-Path (Join-Path (Join-Path $ma 'CREATORS\CHANNEL_AVATARS') ($safe + '.jpg')))) { $p.local_image_path = 'MEDIA_ASSETS\CREATORS\CHANNEL_AVATARS\' + $safe + '.jpg' }
    }
  }
}
$pers | Export-Csv -Path (Join-Path $db 'personalities.csv') -NoTypeInformation -Encoding UTF8
$pers | ConvertTo-Json -Depth 5 | Out-File -FilePath (Join-Path $db 'personalities.json') -Encoding UTF8

# 3) Wikipedia/Wikimedia images (profile photos + film posters)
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
  $ok = Save-File $w[2] $dest
  $size = if (Test-Path $dest) { (Get-Item $dest).Length } else { '' }
  $aid = Next-AssetId
  $assets.Add([PSCustomObject][ordered]@{ asset_id = $aid; associated_content_id = if ($w[0] -eq 'content') { $w[1] } else { '' }; associated_personality_id = if ($w[0] -eq 'personality') { $w[1] } else { '' }; asset_type = if ($w[0] -eq 'content') { 'film_poster' } else { 'profile_photo' }; filename = $w[4]; original_url = $w[2]; source_website = 'Wikipedia/Wikimedia Commons'; width = ''; height = ''; format = 'jpg'; file_size = $size; rights_holder = ''; licensing_status = $w[5]; attribution_required = 'yes'; commercial_use_allowed = 'unknown'; download_status = if ($ok) { 'downloaded' } else { 'failed' } })
  if ($ok) { $downloaded.Add([PSCustomObject][ordered]@{ asset_id = $aid; file = $w[3] + '\' + $w[4]; original_url = $w[2]; bytes = $size; downloaded_at = (Get-Date).ToString('s') }) } else { $failed.Add([PSCustomObject][ordered]@{ original_url = $w[2]; reason = 'download failed'; record_id = $w[1] }) }
}
$assets | Export-Csv -Path (Join-Path $db 'media_assets.csv') -NoTypeInformation -Encoding UTF8
$downloaded | ConvertTo-Json -Depth 4 | Out-File -FilePath (Join-Path $base 'MANIFEST\downloaded_assets.json') -Encoding UTF8
$failed | Export-Csv -Path (Join-Path $base 'MANIFEST\failed_downloads.csv') -NoTypeInformation -Encoding UTF8
$sources | Export-Csv -Path (Join-Path $base 'MANIFEST\source_manifest.csv') -NoTypeInformation -Encoding UTF8
Write-Output ('ASSETS total=' + $assets.Count + ' downloaded=' + $downloaded.Count + ' failed=' + $failed.Count)
