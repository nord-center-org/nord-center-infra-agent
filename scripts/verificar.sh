#!/usr/bin/env bash
# Roda localmente os gates do CI da infra (SPEC-01 E09), na mesma ordem e com os mesmos comandos, para o PR
# não descobrir no GitHub o que dava para ver antes do push.
#
# Uso: scripts/verificar.sh [base]   (base padrão: origin/develop)
#
# Gate do CI                   Aqui
# MCP CI / mcp-build           npm ci, npm run build e npm test em mcp/
# Specs / specs                testes do registro e dos rulesets, e specs.mjs validar --base <base>
# (hook pre-push)              gitleaks nos commits novos desde a base
#
# A infra fica fora do limite de linhas (config/programacao-incremental.json).
# Sem GITHUB_TOKEN, o validar não confere reservas em PRs abertos; o CI confere.
# Precisa de: git, Node 24 e gitleaks 8.19+. Falta de ferramenta reprova.
# Saída: 0 se todos os gates passam; 1 se algum falha (todos rodam e o resumo lista os que falharam);
#        2 se a base não existe.
set -uo pipefail

raiz="$(git rev-parse --show-toplevel)"
cd "$raiz"
base="${1:-origin/develop}"
git rev-parse --verify --quiet "$base^{commit}" >/dev/null || { echo "verificar: base $base não encontrada. Rode: git fetch origin" >&2; exit 2; }

falhas=()
etapa() { # etapa <nome> <comando...>
  local nome="$1"; shift
  echo "▶ $nome"
  if "$@"; then echo "✔ $nome"; else echo "✘ $nome"; falhas+=("$nome"); fi
}
precisa() { command -v "$1" >/dev/null || { echo "  $1 não instalado: $2" >&2; return 1; }; }

mcp_build() {
  precisa npm "instale o Node 24" || return 1
  (cd mcp && npm ci && npm run build && npm test)
}

specs() {
  precisa node "instale o Node 24" || return 1
  node --test scripts/specs/lib.test.mjs &&
    node --test scripts/rulesets/gerar.test.mjs &&
    node scripts/specs/specs.mjs validar --base "$base"
}

gitleaks_novos() {
  precisa gitleaks "https://github.com/gitleaks/gitleaks#installing" || return 1
  gitleaks git --redact --no-banner --exit-code 1 --log-opts="$base..HEAD" .
}

etapa "MCP CI (mcp-build)" mcp_build
etapa "Specs" specs
etapa "Secret Scanning (Gitleaks)" gitleaks_novos

echo
if [ "${#falhas[@]}" -eq 0 ]; then
  echo "verificar: todos os gates passaram."
else
  echo "verificar: falharam: ${falhas[*]}"
  exit 1
fi
