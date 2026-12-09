[CmdletBinding()]
param(
  [Parameter(Mandatory)][string]$Blender,
  [string]$Pasta = (Join-Path $HOME 'nord-work/avatar-toolchain'),
  [switch]$ComMocap
)
$ErrorActionPreference = 'Stop'
$lock = Get-Content -LiteralPath (Join-Path $PSScriptRoot 'avatar-toolchain.lock.json') -Raw | ConvertFrom-Json
$Blender = (Resolve-Path -LiteralPath $Blender).Path
$version = & $Blender --version
if ($LASTEXITCODE -ne 0 -or $version[0] -notmatch ('^Blender ' + [regex]::Escape($lock.blender.version) + '(\s|$)')) {
  throw "A bancada exige Blender $($lock.blender.version) da distribuição oficial."
}
$Pasta = [IO.Path]::GetFullPath($Pasta)
$repo = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '../../../..')).TrimEnd('\','/')
if ($Pasta.TrimEnd('\','/').Equals($repo, [StringComparison]::OrdinalIgnoreCase) -or
    $Pasta.StartsWith($repo + [IO.Path]::DirectorySeparatorChar, [StringComparison]::OrdinalIgnoreCase)) {
  throw 'Escolha uma pasta fora do repositório para os downloads e o perfil.'
}
function Get-CheckedFile($Entry, [string]$File) {
  $uri = [uri]$Entry.url
  if ($uri.Scheme -ne 'https' -or $uri.Host -notin @('extensions.blender.org', 'mocap.cs.cmu.edu')) {
    throw "Origem inesperada: $uri"
  }
  if (-not (Test-Path -LiteralPath $File -PathType Leaf)) {
    & curl.exe --fail --silent --show-error --location --max-redirs 3 --proto '=https' --proto-redir '=https' --output "$File.part" $uri.AbsoluteUri
    if ($LASTEXITCODE) { throw "Download falhou: $uri" }
    $check = "$File.part"
  } else {
    $check = $File
  }
  $hash = (Get-FileHash -LiteralPath $check -Algorithm SHA256).Hash
  if ((Get-Item -LiteralPath $check).Length -ne $Entry.bytes -or $hash -ne $Entry.sha256) {
    throw "Integridade divergente: $check. Não será usado."
  }
  if ($check -ne $File) { Move-Item -LiteralPath $check -Destination $File }
}
[IO.Directory]::CreateDirectory($Pasta) | Out-Null
$zip = Join-Path $Pasta "mpfb-$($lock.mpfb.version).zip"
Get-CheckedFile $lock.mpfb $zip
$profile = Join-Path $Pasta 'blender-profile'
$previous = $env:BLENDER_USER_RESOURCES
try {
  $env:BLENDER_USER_RESOURCES = $profile
  & $Blender --offline-mode --command extension install-file --repo user_default --enable $zip
  if ($LASTEXITCODE) { throw 'A instalação isolada do MPFB falhou.' }
  $tools = Join-Path $Pasta 'gltf-tools'
  [IO.Directory]::CreateDirectory($tools) | Out-Null
  $packages = @($lock.npm.PSObject.Properties | ForEach-Object { "$($_.Name)@$($_.Value.version)" })
  & npm.cmd --prefix $tools install --save-exact --package-lock --ignore-scripts --no-audit --no-fund --registry https://registry.npmjs.org @packages
  if ($LASTEXITCODE) { throw 'Instalação npm falhou.' }
  $verify = @"
const fs = require('node:fs');
const lock = JSON.parse(fs.readFileSync(process.argv[1], 'utf8')).npm;
const actual = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')).packages;
for (const [name, expected] of Object.entries(lock)) {
  const got = actual['node_modules/' + name];
  if (!got || got.version !== expected.version || got.integrity !== expected.integrity) {
    throw new Error('Integridade npm divergente: ' + name);
  }
}
"@
  & node -e $verify (Join-Path $PSScriptRoot 'avatar-toolchain.lock.json') (Join-Path $tools 'package-lock.json')
  if ($LASTEXITCODE) { throw 'Verificação npm falhou.' }
  if ($ComMocap) {
    $motion = Join-Path $Pasta 'cmu-35-01'
    [IO.Directory]::CreateDirectory($motion) | Out-Null
    foreach ($file in $lock.cmu.files) { Get-CheckedFile $file (Join-Path $motion $file.name) }
  }
  $smoke = Join-Path $Pasta 'smoke'
  & $Blender -b --offline-mode --disable-autoexec --python-exit-code 17 --python (Join-Path $PSScriptRoot 'testar-bancada-avatar.py') -- $smoke
  if ($LASTEXITCODE) { throw 'Ensaio Blender falhou.' }
  & node (Join-Path $PSScriptRoot 'validar-glb.cjs') $tools (Join-Path $smoke 'ensaio.glb') --rig
  if ($LASTEXITCODE) { throw 'Ensaio GLB falhou.' }
} finally {
  $env:BLENDER_USER_RESOURCES = $previous
}
