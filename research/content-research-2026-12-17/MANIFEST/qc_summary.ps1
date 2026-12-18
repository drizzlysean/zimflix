$ErrorActionPreference = 'Stop'
$base = 'C:\Users\MRSEANNYAKUTIRA\Downloads\Zimflix_Launch_Site_Source_v1\ZIMFLIX_CONTENT_RESEARCH'
$db = Join-Path $base 'DATABASE'
$content = Import-Csv -Path (Join-Path $db 'content_catalog.csv') -Encoding UTF8
$pers = Import-Csv -Path (Join-Path $db 'personalities.csv') -Encoding UTF8
$channels = Import-Csv -Path (Join-Path $db 'channels.csv') -Encoding UTF8
$lines = New-Object System.Collections.Generic.List[string]
$lines.Add('ZIMFLIX RESEARCH QC SUMMARY - 2026-12-17')
$lines.Add('content_records=' + $content.Count)
$lines.Add('personalities=' + $pers.Count)
$lines.Add('channels=' + $channels.Count)
$lines.Add('--- content by category ---')
$content | Group-Object category | Sort-Object Count -Descending | ForEach-Object { $lines.Add($_.Name + '=' + $_.Count) }
$lines.Add('--- content by type ---')
$content | Group-Object content_type | Sort-Object Count -Descending | ForEach-Object { $lines.Add($_.Name + '=' + $_.Count) }
$lines.Add('--- verification ---')
$content | Group-Object verification_status | Sort-Object Count -Descending | ForEach-Object { $lines.Add($_.Name + '=' + $_.Count) }
$lines.Add('--- duplication checks ---')
$dupIds = $content | Group-Object content_id | Where-Object { $_.Count -gt 1 }
$lines.Add('duplicate_content_ids=' + $dupIds.Count)
$yt = $content | Where-Object { $_.youtube_video_id } | Group-Object youtube_video_id | Where-Object { $_.Count -gt 1 }
$lines.Add('duplicate_youtube_ids=' + $yt.Count)
foreach ($g in $yt) { $lines.Add('  DUP ' + $g.Name + ' x' + $g.Count + ' :: ' + (($g.Group | ForEach-Object { $_.content_id + ' ' + $_.title }) -join ' ; ')) }
$withYt = ($content | Where-Object { $_.youtube_video_id }).Count
$lines.Add('records_with_youtube_id=' + $withYt)
$lines.Add('records_without_access_url=' + (($content | Where-Object { -not $_.direct_access_url }).Count))
$maPath = Join-Path $db 'media_assets.csv'
if (Test-Path $maPath) {
  $assets = Import-Csv -Path $maPath -Encoding UTF8
  $lines.Add('--- media assets ---')
  $lines.Add('assets_total=' + $assets.Count)
  $assets | Group-Object asset_type | Sort-Object Count -Descending | ForEach-Object { $lines.Add('type ' + $_.Name + '=' + $_.Count) }
  $assets | Group-Object download_status | Sort-Object Count -Descending | ForEach-Object { $lines.Add('status ' + $_.Name + '=' + $_.Count) }
  $lines.Add('assets_with_confirmed_commercial_use=' + (($assets | Where-Object { $_.commercial_use_allowed -eq 'yes' }).Count))
}
$lines | Set-Content -Path (Join-Path $base 'RESEARCH_REPORTS\_qc_summary.txt') -Encoding UTF8
$lines | ForEach-Object { Write-Output $_ }
