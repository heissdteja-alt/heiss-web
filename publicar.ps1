<#
  publicar.ps1 — Prepara dist/ solo con los archivos públicos del sitio y lo despliega en Cloudflare Pages.

  Uso (desde la carpeta del repo, en PowerShell):
    .\publicar.ps1                 # prepara dist/ y despliega
    .\publicar.ps1 -SoloPreparar   # prepara dist/ y muestra su contenido, sin desplegar

  Los documentos internos (CLAUDE.md, DESIGN.md, BRIEF_SITIO.md, README.md, diseno-referencia.html)
  no se copian, así que no se publican.
#>
param(
  [switch]$SoloPreparar
)

$ErrorActionPreference = 'Stop'
Set-Location -Path $PSScriptRoot

# Archivos y carpetas públicos del sitio. Si agregas una página nueva, súmala aquí.
$publicos = @(
  'index.html',
  'aviso-de-privacidad.html',
  '404.html',      # página de error con la marca
  '_headers',      # cabeceras de seguridad (CSP) y caché para Cloudflare Pages
  'robots.txt',
  'sitemap.xml',
  'css',
  'js',
  'assets'         # logo, favicon, apple-touch-icon e imagen Open Graph
)

# 1. Comprobar que todo existe antes de tocar nada.
$faltan = $publicos | Where-Object { -not (Test-Path -LiteralPath $_) }
if ($faltan) {
  Write-Error "Faltan estos archivos o carpetas: $($faltan -join ', '). No se publicó nada."
}

# 2. Borrar y volver a crear dist/.
$dist = Join-Path $PSScriptRoot 'dist'
if (Test-Path -LiteralPath $dist) {
  Remove-Item -LiteralPath $dist -Recurse -Force -Confirm:$false
}
New-Item -ItemType Directory -Path $dist | Out-Null

# 3. Copiar solo lo público.
foreach ($item in $publicos) {
  Copy-Item -LiteralPath $item -Destination $dist -Recurse -Force
}

Write-Host "dist/ listo con estos archivos:" -ForegroundColor Green
Get-ChildItem -LiteralPath $dist -Recurse -File |
  ForEach-Object { '  ' + $_.FullName.Substring($dist.Length + 1).Replace('\', '/') } |
  Sort-Object

if ($SoloPreparar) {
  Write-Host "Modo -SoloPreparar: no se desplegó nada." -ForegroundColor Yellow
  return
}

# 4. Desplegar.
npx wrangler pages deploy dist --project-name heiss-web --branch main
if ($LASTEXITCODE -ne 0) {
  Write-Error "El despliegue falló (código $LASTEXITCODE)."
}
