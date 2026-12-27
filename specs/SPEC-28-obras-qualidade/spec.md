# SPEC-28 — Spec

> Proposta do plano unificado do NordTool (dezembro de 2026). A situação atual ainda não foi conferida no código: confira antes de escrever o plano de implementação (policies/specs.md, seção 3).

**No MVP:** não.

**Origem:** Cap. 6, rodada 2 (q08, q09, q10).

**O que é:** RTE com programação da concretagem, notas dos caminhões e corpos de prova aos 7 e 28 dias, no padrão da Cury com cabeçalho editável. Diário (RDO) completo com fechamento do dia por aceite no app (nome, data, hora e versão travada). Modelo de FVS com versão, critério de aceite e reinspeção. Aceite do morador na entrega por link com código de uso único.

**Situação atual:** a conferir no código ao planejar.

**O que fazer:**

1. RTE novo, ligado à Cubicagem e ao pavimento.
2. Refatorar Diário e Controle de FVs (conferir as features `diario-obra` e `controle-fvs`, que já têm versões em andamento).
3. Aceite do morador reaproveitando o Controle de chaves.
4. Documentos imutáveis com versão e hash.

**Critérios de aceite:**

- Um diário fechado não muda; a correção gera versão nova.
- Reprova de FVS gera pendência e reinspeção.
- O morador aceita a entrega pelo celular sem ter conta.

**Depende de:** SPEC-21, SPEC-09.

## Situação atual conferida (2026-12-27)

Conferido em `develop` do backend (`fdc69e0`) e do frontend (`b616981`).

| Ponto do plano | Conferido | Observação |
|---|---|---|
| RTE ligado à Cubicagem e ao pavimento | não existe | `/organizacional/rte` abre um placeholder (`components/Placeholder`). A Cubicagem v1 já calcula o volume das peças. |
| Diário com fechamento travado | em parte | Diário v2: fechar exige foto, gera o PDF e guarda o histórico; reabrir é só ADMIN, com motivo, e o PDF anterior fica guardado. Falta o aceite com versão travada. |
| FVS com versão e reinspeção | em parte | Controle de FVs v2: lista de FVs por ciclo, histórico e reinspeção ligada à FV reprovada (RN-09). Falta versão do modelo, critério de aceite e a pendência na reprova. |
| Aceite do morador | não existe | O Controle de chaves v3 registra retirada e devolução, com comprovante; não há aceite do morador nem rota pública. |
| Documentos com versão e hash | não existe | Os PDFs do diário ficam no armazenamento, sem hash. |
