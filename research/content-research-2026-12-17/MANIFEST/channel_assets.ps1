$ErrorActionPreference = 'Continue'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$base = 'C:\Users\MRSEANNYAKUTIRA\Downloads\Zimflix_Launch_Site_Source_v1\ZIMFLIX_CONTENT_RESEARCH'
$db = Join-Path $base 'DATABASE'
$ma = Join-Path $base 'MEDIA_ASSETS'
$ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36'
$channels = Import-Csv -Path (Join-Path $db 'channels.csv') -Encoding UTF8
$pers = Import-Csv -Path (Join-Path $db 'personalities.csv') -Encoding UTF8
$assets = New-Object System.Collections.Generic.List[object]
foreach ($a in (Import-Csv -Path (Join-Path $db 'media_assets.csv') -Encoding UTF8)) { $assets.Add($a) }
$maxId = 0
foreach ($a in $assets) { $n = [int]($a.asset_id -replace 'ZF-AS-', ''); if ($n -gt $maxId) { $maxId = $n } }
$counter = $maxId
$newRows = New-Object System.Collections.Generic.List[object]
function Next-AssetId { $script:counter++; return ('ZF-AS-{0:D4}' -f $script:counter) }
function Save-File($url, $dest) { try { Invoke-WebRequest -Uri $url -OutFile $dest -UseBasicParsing -UserAgent $ua -TimeoutSec 40; return $true } catch { return $false } }
$socialMap = @{}
foreach ($c in $channels) {
  if ([string]::IsNullOrWhiteSpace($c.channel_url)) { continue }
  $safe = ($c.channel_name -replace '[^A-Za-z0-9_.-]', '_'); if ($safe.Length -gt 60) { $safe = $safe.Substring(0, 60) }
  $html = ''
  try { $html = (Invoke-WebRequest -Uri $c.channel_url -UseBasicParsing -UserAgent $ua -TimeoutSec 20).Content } catch { Write-Output ('channel page failed: ' + $c.channel_url) }
  if (-not $html) { continue }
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
    $file = $safe + '.jpg'; $dest = Join-Path (Join-Path $ma 'CREATORS\CHANNEL_AVATARS') $file
    $ok = if (Test-Path $dest) { $true } else { Save-File $avatar $dest }
    $size = if (Test-Path $dest) { (Get-Item $dest).Length } else { '' }
    $newRows.Add([PSCustomObject][ordered]@{ asset_id = (Next-AssetId); associated_content_id = ''; associated_personality_id = ''; asset_type = 'channel_avatar'; filename = $file; original_url = $avatar; source_website = 'YouTube'; width = ''; height = ''; format = 'jpg'; file_size = $size; rights_holder = ''; licensing_status = 'unknown_no_permission_confirmed'; attribution_required = 'unknown'; commercial_use_allowed = 'unknown'; download_status = if ($ok) { 'downloaded' } else { 'failed' } })
  }
  if ($banner) {
    $file = $safe + '_banner.jpg'; $dest = Join-Path (Join-Path $ma 'CREATORS\CHANNEL_BANNERS') $file
    $ok = if (Test-Path $dest) { $true } else { Save-File $banner $dest }
    $size = if (Test-Path $dest) { (Get-Item $dest).Length } else { '' }
    $newRows.Add([PSCustomObject][ordered]@{ asset_id = (Next-AssetId); associated_content_id = ''; associated_personality_id = ''; asset_type = 'channel_banner'; filename = $file; original_url = $banner; source_website = 'YouTube'; width = ''; height = ''; format = 'jpg'; file_size = $size; rights_holder = ''; licensing_status = 'unknown_no_permission_confirmed'; attribution_required = 'unknown'; commercial_use_allowed = 'unknown'; download_status = if ($ok) { 'downloaded' } else { 'failed' } })
  }
  $socials = [regex]::Matches($html, 'https?://(?:www\.)?(?:instagram|facebook|tiktok)\.com/[A-Za-z0-9_.\-/?=&%]+') | ForEach-Object { $_.Value } | Sort-Object -Unique
  $socialMap[$c.channel_url] = $socials
  Start-Sleep -Milliseconds 300
}
$channels | Select-Object channel_id,channel_name,channel_type,platform,channel_url,owner_or_creator,subscriber_count,profile_image_url,banner_url,country,primary_language,content_categories,verification_status,research_date | Export-Csv -Path (Join-Path $db 'channels.csv') -NoTypeInformation -Encoding UTF8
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
      $safe = ($chan.channel_name -replace '[^A-Za-z0-9_.-]', '_'); if ($safe.Length -gt 60) { $safe = $safe.Substring(0, 60) }
      if (-not $p.local_image_path -and (Test-Path (Join-Path (Join-Path $ma 'CREATORS\CHANNEL_AVATARS') ($safe + '.jpg')))) { $p.local_image_path = 'MEDIA_ASSETS\CREATORS\CHANNEL_AVATARS\' + $safe + '.jpg' }
    }
  }
}
$pers | Export-Csv -Path (Join-Path $db 'personalities.csv') -NoTypeInformation -Encoding UTF8
$pers | ConvertTo-Json -Depth 5 | Out-File -FilePath (Join-Path $db 'personalities.json') -Encoding UTF8
# retry the three failed Wikimedia files with thumbnail URLs
$retry = @(
  @('ZF-PER-030','https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Tsitsi_Dangarembga_2006-11.jpg/330px-Tsitsi_Dangarembga_2006-11.jpg','CREATORS\PROFILE_PHOTOS','tsitsi_dangarembga.jpg'),
  @('ZF-FIL-001','https://upload.wikimedia.org/wikipedia/en/thumb/0/00/Neria_poster.jpg/274px-Neria_poster.jpg','FILMS\POSTERS','neria_poster.jpg'),
  @('ZF-FIL-007','https://upload.wikimedia.org/wikipedia/en/thumb/e/e5/Cook-off-south-african-movie-poster-md.jpg/265px-Cook-off-south-african-movie-poster-md.jpg','FILMS\POSTERS','cook_off_poster.jpg')
)
foreach ($r in $retry) {
  $dest = Join-Path (Join-Path $ma $r[2]) $r[3]
  $ok = Save-File $r[1] $dest
  $size = if (Test-Path $dest) { (Get-Item $dest).Length } else { '' }
  $newRows.Add([PSCustomObject][ordered]@{ asset_id = (Next-AssetId); associated_content_id = if ($r[0] -like 'ZF-FIL*') { $r[0] } else { '' }; associated_personality_id = if ($r[0] -like 'ZF-PER*') { $r[0] } else { '' }; asset_type = 'image_retry'; filename = $r[3]; original_url = $r[1]; source_website = 'Wikipedia/Wikimedia Commons'; width = ''; height = ''; format = 'jpg'; file_size = $size; rights_holder = ''; licensing_status = 'research_only_verify_licence'; attribution_required = 'yes'; commercial_use_allowed = 'unknown'; download_status = if ($ok) { 'downloaded' } else { 'failed' } })
}
foreach ($r in $newRows) { $assets.Add($r) }
$assets | Export-Csv -Path (Join-Path $db 'media_assets.csv') -NoTypeInformation -Encoding UTF8
$down = $assets | Where-Object { $_.download_status -eq 'downloaded' }
$down | ConvertTo-Json -Depth 4 | Out-File -FilePath (Join-Path $base 'MANIFEST\downloaded_assets.json') -Encoding UTF8
$assets | Where-Object { $_.download_status -eq 'failed' } | Export-Csv -Path (Join-Path $base 'MANIFEST\failed_downloads.csv') -NoTypeInformation -Encoding UTF8
$srcRows = New-Object System.Collections.Generic.List[object]
foreach ($s in (Import-Csv -Path (Join-Path $base 'MANIFEST\source_manifest.csv') -Encoding UTF8)) { $srcRows.Add($s) }
foreach ($r in $newRows) {
  $srcRows.Add([PSCustomObject][ordered]@{ record_id = if ($r.associated_content_id) { $r.associated_content_id } else { $r.associated_personality_id }; source_url = 'YouTube/Wikipedia'; asset_url = $r.original_url; local_path = $r.filename; status = $r.download_status })
}
$srcRows | Export-Csv -Path (Join-Path $base 'MANIFEST\source_manifest.csv') -NoTypeInformation -Encoding UTF8
Write-Output ('CHANNEL PASS new_rows=' + $newRows.Count + ' assets_total=' + $assets.Count + ' downloaded=' + $down.Count)
