#!/usr/bin/env pwsh
# =============================================================================
# instalar-skills.ps1 - instala as skills do Open Higgsfield no Claude Code
#   Copia as skills do submodulo vendor/open-higgsfield-skills (fixado num
#   commit revisado) para a pasta de skills do usuario no Claude Code.
# version: 1.0.0 | lastUpdated: 2026-12-28 | infra: nord-center-infra-agent
# -----------------------------------------------------------------------------
# POR QUE
#   O Marketing v4 (features/marketing/v4.md) usa os workflows do Open
#   Higgsfield. As 38 skills completas (video-director, voiceover, lip-sync...)
#   ficam no PC para o Claude Code usar. O commit fica fixo para nao receber
#   mudanca sem revisao: o projeto e novo e muda rapido.
#
# RUNTIME
#   Windows PowerShell 5.1+ ou PowerShell 7+ (pwsh), com git no PATH.
#   Na raiz da infra:
#   powershell -NoProfile -ExecutionPolicy Bypass -File scripts/open-higgsfield/instalar-skills.ps1 [parametros]
#
# PARAMETROS (todos opcionais)
#   -Destino <path>   Pasta de skills. Default: $HOME\.claude\skills
#   -Sobrescrever     Substitui uma skill que ja exista com o mesmo nome.
#                     Sem ele, a skill existente fica como esta.
#   -Simular          So mostra o que faria, sem copiar nada.
#   -Help             Mostra este cabecalho.
#
# O QUE FAZ
#   1. git submodule update --init vendor/open-higgsfield-skills
#   2. Confere se o submodulo esta no commit esperado (para se nao estiver).
#   3. Copia cada pasta skills/<nome> que tem SKILL.md para <Destino>\<nome>.
#
# NAO FAZ
#   Nao instala o ComfyUI, nao baixa pesos de modelo, nao abre conta e nao
#   gasta nada. Isso fica com quem usa (veja features/marketing/v4.md).
# =============================================================================
[CmdletBinding()]
param(
    [string]$Destino = (Join-Path (Join-Path $HOME ".claude") "skills"),
    [switch]$Sobrescrever,
    [switch]$Simular,
    [switch]$Help
)

$ErrorActionPreference = "Stop"
$Commit = "99697cd1f94020f95172389753d60a5d061f3f60"
$Submodulo = "vendor/open-higgsfield-skills"

if ($Help) {
    Get-Content -LiteralPath $PSCommandPath | Where-Object { $_ -match '^#' } | ForEach-Object { $_ -replace '^# ?', '' }
    exit 0
}

if (-not (Get-Command git -ErrorAction SilentlyContinue)) { throw "git nao encontrado no PATH." }

$raiz = (& git -C $PSScriptRoot rev-parse --show-toplevel).Trim()
if ($LASTEXITCODE -ne 0 -or -not $raiz) { throw "Rode a partir de um clone do nord-center-infra-agent." }

Write-Host "Atualizando o submodulo $Submodulo..."
& git -C $raiz submodule update --init -- $Submodulo
if ($LASTEXITCODE -ne 0) { throw "Nao foi possivel baixar o submodulo." }

$pasta = Join-Path $raiz $Submodulo
$atual = (& git -C $pasta rev-parse HEAD).Trim()
if ($atual -ne $Commit) {
    throw "O submodulo esta no commit $atual, e o revisado e $Commit. Nada foi copiado."
}

$origem = Join-Path $pasta "skills"
$skills = Get-ChildItem -LiteralPath $origem -Directory | Where-Object { Test-Path -LiteralPath (Join-Path $_.FullName "SKILL.md") }
if (-not $skills) { throw "Nenhuma skill encontrada em $origem." }

if (-not $Simular -and -not (Test-Path -LiteralPath $Destino)) {
    New-Item -ItemType Directory -Path $Destino -Force | Out-Null
}

$copiadas = 0; $mantidas = 0
foreach ($s in $skills) {
    $alvo = Join-Path $Destino $s.Name
    if (Test-Path -LiteralPath $alvo) {
        if (-not $Sobrescrever) {
            Write-Host "  mantida (ja existe): $($s.Name)"
            $mantidas++
            continue
        }
        if (-not $Simular) { Remove-Item -LiteralPath $alvo -Recurse -Force }
    }
    if ($Simular) {
        Write-Host "  copiaria: $($s.Name)"
    } else {
        Copy-Item -LiteralPath $s.FullName -Destination $alvo -Recurse
        Write-Host "  copiada: $($s.Name)"
    }
    $copiadas++
}

$verbo = if ($Simular) { "seriam copiadas" } else { "copiadas" }
Write-Host ""
Write-Host "$copiadas skills $verbo para $Destino; $mantidas mantidas."
Write-Host "Abra uma sessao nova do Claude Code para ele carregar as skills."
Write-Host "Para gerar de verdade, as skills precisam de um ComfyUI com os pesos dos modelos (veja features/marketing/v4.md)."
