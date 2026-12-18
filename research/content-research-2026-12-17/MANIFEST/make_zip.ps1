$ErrorActionPreference = 'Stop'
$base = 'C:\Users\MRSEANNYAKUTIRA\Downloads\Zimflix_Launch_Site_Source_v1\ZIMFLIX_CONTENT_RESEARCH'
$man = Join-Path $base 'MANIFEST'
$fragDir = Join-Path $base 'DATABASE\_fragments'
if (Test-Path $fragDir) {
  $target = Join-Path $man 'fragments'
  New-Item -ItemType Directory -Force -Path $target | Out-Null
  Move-Item (Join-Path $fragDir '*') $target -Force
  Remove-Item $fragDir -Force
}
$parent = Split-Path $base -Parent
$zip = Join-Path $parent 'ZIMFLIX_CONTENT_RESEARCH.zip'
if (Test-Path $zip) { Remove-Item $zip -Force }
Set-Location $parent
Compress-Archive -Path 'ZIMFLIX_CONTENT_RESEARCH' -DestinationPath $zip -CompressionLevel Optimal
Write-Output ('ZIP=' + $zip + ' bytes=' + (Get-Item $zip).Length)
