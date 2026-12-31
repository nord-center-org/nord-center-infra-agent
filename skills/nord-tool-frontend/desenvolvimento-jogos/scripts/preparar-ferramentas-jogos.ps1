[CmdletBinding()]
param(
  [string]$Pasta = $env:NORD_GAMEDEV,
  [switch]$ConferirPasta
)
# Clona as ferramentas obrigatórias de jogos nos commits fixados e confere o ambiente de build.
# Ver references/ferramentas-obrigatorias.md.
$ErrorActionPreference = 'Stop'
$lock = Get-Content -LiteralPath (Join-Path $PSScriptRoot 'ferramentas-jogos.lock.json') -Raw | ConvertFrom-Json
$repo = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '../../../..')).TrimEnd('\', '/')
$raizInfra = (Test-Path -LiteralPath (Join-Path $repo '.git')) -and (Test-Path -LiteralPath (Join-Path $repo 'policies/specs.md'))
$localInfra = Join-Path $repo 'GameDev'
if ([string]::IsNullOrWhiteSpace($Pasta)) {
  # Em uma skill copiada ou clone dentro do OneDrive, conserva o alias local legado.
  $Pasta = if ($raizInfra -and $repo -notmatch '\\OneDrive(?: - [^\\]+)?(?:\\|$)') { $localInfra } else { 'D:\GameDev' }
}
$Pasta = [IO.Path]::GetFullPath($Pasta).TrimEnd('\', '/')
if ($Pasta -match '\\OneDrive(?: - [^\\]+)?(?:\\|$)') { throw 'Use uma pasta fora do OneDrive.' }
$comparacao = [StringComparison]::OrdinalIgnoreCase
if ($Pasta.Equals($repo, $comparacao) -or $Pasta.StartsWith($repo + [IO.Path]::DirectorySeparatorChar, $comparacao)) {
  if (-not $raizInfra -or -not $Pasta.Equals($localInfra, $comparacao)) { throw 'Dentro da infra, use somente a pasta GameDev ignorada pelo Git.' }
  git -C $repo check-ignore -q -- GameDev/
  if ($LASTEXITCODE) { throw 'GameDev precisa estar no gitignore antes de preparar ferramentas.' }
}
if ($ConferirPasta) { Write-Output $Pasta; return }
[IO.Directory]::CreateDirectory($Pasta) | Out-Null

foreach ($r in $lock.repositorios) {
  $destino = Join-Path $Pasta $r.nome
  $origem = "https://github.com/$($r.repo).git"
  if (-not (Test-Path -LiteralPath (Join-Path $destino '.git'))) {
    if ((Test-Path -LiteralPath $destino) -and @(Get-ChildItem -LiteralPath $destino -Force).Count -gt 0) {
      throw "Pasta existente não vazia sem Git: $destino. Preserve o conteúdo e use outra pasta."
    }
    git init --quiet $destino
    if ($LASTEXITCODE) { throw "Falha ao inicializar $destino" }
    git -C $destino remote add origin $origem
    if ($LASTEXITCODE) { throw "Falha ao configurar origem de $destino" }
  }
  $remoto = git -C $destino remote get-url origin
  if ($LASTEXITCODE -or $remoto -ne $origem) { throw "Origem inesperada em $destino. Confira manualmente." }
  $mudancas = @(git -C $destino status --porcelain --untracked-files=all --ignore-submodules=none)
  if ($LASTEXITCODE) { throw "Falha ao verificar estado de $destino" }
  if ($mudancas.Count -gt 0) { throw "Alterações locais em $destino. Preserve-as antes de continuar." }
  $atual = git -C $destino rev-parse --verify HEAD 2>$null
  if ($atual -ne $r.commit) {
    git -C $destino fetch --quiet --depth 1 origin $r.commit
    if ($LASTEXITCODE) { throw "Falha ao baixar $($r.repo)@$($r.commit)" }
    git -C $destino checkout --quiet --detach $r.commit
    if ($LASTEXITCODE) { throw "Falha ao mudar para $($r.commit) em $destino" }
  }
  if ($r.submodulos.Count -gt 0 -and (Test-Path -LiteralPath (Join-Path $destino '.gitmodules'))) {
    $caminhos = @(git -C $destino config -f .gitmodules --get-regexp 'submodule\..*\.path' |
      ForEach-Object { ($_ -split ' ', 2)[1] } |
      Where-Object { $c = $_; -not ($r.semSubmodulos | Where-Object { $c -match [regex]::Escape($_) }) })
    if ($caminhos.Count -gt 0) {
      git -C $destino submodule update --init --recursive --depth 1 -- @caminhos
      if ($LASTEXITCODE) { throw "Falha nos submódulos de $($r.nome)" }
    }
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
