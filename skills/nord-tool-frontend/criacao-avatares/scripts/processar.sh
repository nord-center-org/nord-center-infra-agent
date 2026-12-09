#!/usr/bin/env bash
# Compatibilidade para quem já usa Bash; em Windows, Python direto evita depender de MSYS.
set -euo pipefail
exec "${PYTHON:-python}" "$(dirname "$0")/processar.py" "$@"
