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
