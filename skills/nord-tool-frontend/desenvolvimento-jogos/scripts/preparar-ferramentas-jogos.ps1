[CmdletBinding()]
param(
  [string]$Pasta = $(if ($env:NORD_GAMEDEV) { $env:NORD_GAMEDEV } else { 'D:\GameDev' })
)
# Clona as ferramentas obrigatórias de jogos nos commits fixados e confere o ambiente de build.
# Ver references/ferramentas-obrigatorias.md.
$ErrorActionPreference = 'Stop'
$lock = Get-Content -LiteralPath (Join-Path $PSScriptRoot 'ferramentas-jogos.lock.json') -Raw | ConvertFrom-Json
$Pasta = [IO.Path]::GetFullPath($Pasta)
$repo = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '../../../..')).TrimEnd('\', '/')
if ($Pasta -match '\\OneDrive(\\|$)') { throw 'Use uma pasta fora do OneDrive.' }
if ($Pasta.StartsWith($repo, [StringComparison]::OrdinalIgnoreCase)) { throw 'Use uma pasta fora do repositório.' }
[IO.Directory]::CreateDirectory($Pasta) | Out-Null

foreach ($r in $lock.repositorios) {
  $destino = Join-Path $Pasta $r.nome
  if (-not (Test-Path -LiteralPath (Join-Path $destino '.git'))) {
    git init --quiet $destino
    git -C $destino remote add origin "https://github.com/$($r.repo).git"
  }
  $atual = git -C $destino rev-parse HEAD 2>$null
  if ($atual -ne $r.commit) {
    git -C $destino fetch --quiet --depth 1 origin $r.commit
    if ($LASTEXITCODE) { throw "Falha ao baixar $($r.repo)@$($r.commit)" }
    git -C $destino checkout --quiet --force $r.commit
  }
  if ($r.submodulos.Count -gt 0 -and (Test-Path -LiteralPath (Join-Path $destino '.gitmodules'))) {
    $caminhos = @(git -C $destino config -f .gitmodules --get-regexp 'submodule\..*\.path' |
      ForEach-Object { ($_ -split ' ', 2)[1] } |
      Where-Object { $c = $_; -not ($r.semSubmodulos | Where-Object { $c -match [regex]::Escape($_) }) })
    git -C $destino submodule update --init --recursive --depth 1 -- @caminhos
    if ($LASTEXITCODE) { throw "Falha nos submódulos de $($r.nome)" }
  }
  Write-Output "OK  $($r.nome) $($r.commit.Substring(0, 12))"
}

# Conferência do ambiente (não instala nada sozinho).
$faltando = @()
$vswhere = "${env:ProgramFiles(x86)}\Microsoft Visual Studio\Installer\vswhere.exe"
$vs = if (Test-Path $vswhere) { & $vswhere -products * -requires Microsoft.VisualStudio.Component.VC.Tools.x86.x64 -property installationPath } else { $null }
if (-not $vs) { $faltando += "Visual Studio Build Tools 2022 com VCTools ($($lock.ferramentas.visualStudioBuildTools.origem))" }
foreach ($cmd in 'cmake', 'ninja', 'dotnet') {
  if (-not (Get-Command $cmd -ErrorAction SilentlyContinue)) { $faltando += "$cmd no PATH" }
}
$godot = Get-Command 'Godot_v4.8-stable_win64*' -ErrorAction SilentlyContinue
if (-not $godot) { $faltando += "Godot $($lock.ferramentas.godot.versao) no PATH ($($lock.ferramentas.godot.origem))" }
if (-not $env:VULKAN_SDK -or -not (Test-Path (Join-Path $env:VULKAN_SDK 'Lib\shaderc_sharedd.lib'))) {
  $faltando += "Vulkan SDK $($lock.ferramentas.vulkanSdk.versao) com as bibliotecas de debug (VULKAN_SDK)"
}
& python -m SCons --version *> $null
if ($LASTEXITCODE) { $faltando += 'SCons (python -m pip install --user scons)' }

if ($faltando.Count) {
  Write-Output ''
  Write-Output 'Falta no ambiente:'
  $faltando | ForEach-Object { Write-Output "  - $_" }
  exit 1
}
Write-Output 'Ambiente completo.'
