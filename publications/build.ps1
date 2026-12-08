# Akademik çalışmaların PDF'lerini üretir: publications/*.typ → public/files/publications/*.pdf (yayımlanmış çalışmalar,
# whitepaper, manifesto) ya da publications/drafts/*.pdf (yayımlanmamış: sitenin sunduğu public/ altına hiç girmez).
# Yayımlanmış = src/content/publications/index.ts'in içe aktardığı katalog dosyası (PUBLICATIONS listesi).
# Önce Markdown kaynağından .typ üret:  node publications/md2typ.mjs <yazı.md>  (şekiller: node publications/figures/<numara>.mjs)
# Kullanım:  powershell -File publications/build.ps1 [-Name evolution-of-digital-identity-tr]
param([string[]]$Name)
$ErrorActionPreference = 'Stop'
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$web  = Split-Path -Parent $here
$out  = Join-Path $web 'public/files/publications'
$typst = (Get-ChildItem -Path (Join-Path $web 'tools') -Recurse -Filter 'typst.exe' | Select-Object -First 1).FullName

$fontArgs = @()
foreach ($f in @((Join-Path $web 'tools/fonts'), (Join-Path $web '../../marketing/shared/fonts'))) {
  if (Test-Path $f) { $fontArgs += @('--font-path', (Resolve-Path $f).Path) }
}
if (-not (Test-Path $out)) { New-Item -ItemType Directory -Path $out | Out-Null }
$drafts = Join-Path $here 'drafts'
if (-not (Test-Path $drafts)) { New-Item -ItemType Directory -Path $drafts | Out-Null }
$catalog = Get-Content -Raw -Encoding UTF8 (Join-Path $web 'src/content/publications/index.ts')
$published = @([regex]::Matches($catalog, 'from "\./([a-z0-9-]+)"') | ForEach-Object { $_.Groups[1].Value } | Where-Object { $_ -ne 'types' })

$files = Get-ChildItem -Path $here -Filter '*.typ' | Where-Object { $_.Name -ne 'template.typ' }
if ($Name) { $files = $files | Where-Object { $Name -contains $_.BaseName } }
foreach ($f in $files) {
  $id = $f.BaseName -replace '-[a-z]{2}$', ''
  $dir = if ($f.BaseName -match '^(whitepaper|manifesto)-' -or $published -contains $id) { $out } else { $drafts }
  $pdf = Join-Path $dir ($f.BaseName + '.pdf')
  & $typst compile --root $web @fontArgs $f.FullName $pdf
  if ($?) {
    Write-Output "built $($f.BaseName).pdf$(if ($dir -eq $drafts) { ' (taslak: publications/drafts/)' })"
    # Whitepaper ve manifesto sitenin kök adresinden de sunulur (/whitepaper-<dil>.pdf, /manifesto-<dil>.pdf)
    if ($f.BaseName -match '^(whitepaper|manifesto)-') { Copy-Item $pdf (Join-Path $web ('public/' + $f.BaseName + '.pdf')) -Force }
  }
}
