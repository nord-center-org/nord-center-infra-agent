# Valida seleção de pasta sem clonar, instalar ou alterar ferramentas.
$ErrorActionPreference = 'Stop'
$preparar = Join-Path $PSScriptRoot 'preparar-ferramentas-jogos.ps1'
$repo = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '../../../..')).TrimEnd('\', '/')
$legado = 'D:\GameDev'
$envAntes = $env:NORD_GAMEDEV
function Esperar-Igual([string]$atual, [string]$esperado) {
  if ($atual -ne $esperado) { throw "Esperava $esperado; recebi $atual" }
}
function Esperar-Bloqueio([string]$alvo) {
  $bloqueado = $false
  try { & $preparar -Pasta $alvo -ConferirPasta | Out-Null }
  catch { $bloqueado = $true }
  if (-not $bloqueado) { throw "Caminho deveria ser recusado: $alvo" }
}
try {
  $env:NORD_GAMEDEV = ''
  $esperado = if ($repo -match '\\OneDrive(?: - [^\\]+)?(?:\\|$)') { $legado } else { Join-Path $repo 'GameDev' }
  Esperar-Igual (& $preparar -ConferirPasta) $esperado
  Esperar-Igual (& $preparar -Pasta $legado -ConferirPasta) $legado
  $env:NORD_GAMEDEV = 'D:\GameDev'
  Esperar-Igual (& $preparar -ConferirPasta) $legado
  Esperar-Bloqueio (Join-Path $repo 'outra-pasta')
  Esperar-Bloqueio 'C:\OneDrive\GameDev'
  Esperar-Bloqueio 'C:\OneDrive - Empresa\GameDev'
  Write-Output '6/6 verificações de caminho passaram.'
} finally {
  $env:NORD_GAMEDEV = $envAntes
}
