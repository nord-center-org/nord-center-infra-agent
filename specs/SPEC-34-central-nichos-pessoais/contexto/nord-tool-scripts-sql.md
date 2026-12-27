# SPEC-34 — Contexto: nord-tool-scripts-sql

Conferido em 2026-12-27, pelas consultas do backend (o repositório não foi clonado neste planejamento).

## Hoje

- As tabelas do Casamento são lidas pelas consultas `SPS/SPI/SPU/SPD.CASAMENTO.*` do backend.
- A conta e o tipo de conta ainda não existem: chegam com a SPEC-21 E01 e a SPEC-25.

## Muda nesta spec

| Etapa | Arquivos |
|---|---|
| E05 | DDL do tipo `DEMONSTRACAO`, tabela de demonstrações e dados fictícios por nicho, com entrada no `filelist.txt` |
| E07 | conversão da demonstração em conta |
| E09 | DDL e DML do tipo de evento e migração dos dados do Casamento, com entrada no `filelist.txt` |
