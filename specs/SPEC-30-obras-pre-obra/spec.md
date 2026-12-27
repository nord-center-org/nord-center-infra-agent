# SPEC-30 — Spec

> Proposta do plano unificado do NordTool (dezembro de 2026). A situação atual ainda não foi conferida no código: confira antes de escrever o plano de implementação (policies/specs.md, seção 3).

**No MVP:** não.

**Origem:** Cap. 6, rodada 2 (q11, q12).

**O que é:** Pré-obra mínima (cadastro do empreendimento e checklist de documentos com validade) mais a viabilidade econômica (VGV, custo, margem, cenários). Orçamento por versões (paramétrico, preliminar, executivo, definitivo) e projetos com a mesma fila de liberação até "liberado para obra". Depois: estudo de massa, solo, estudo social, laudo de vizinhança e geração de projeto.

**Situação atual:** a conferir no código ao planejar.

**O que fazer:**

1. Checklist de documentos com validade e alerta.
2. Viabilidade econômica com versões das premissas.
3. Fila de liberação comum a orçamento e projetos.
4. Ondas seguintes registradas como etapas bloqueadas.

**Critérios de aceite:**

- Só a revisão liberada aparece no canteiro.
- Cada versão do orçamento fica preservada.
- A viabilidade mostra três cenários.

**Depende de:** SPEC-21, SPEC-09.

## Situação atual conferida (2026-12-27)

Conferido em `develop` do backend (`fdc69e0`) e do frontend (`b616981`).

| Ponto do plano | Conferido | Observação |
|---|---|---|
| Pré-obra e checklist de documentos | não existe | Nenhuma tela nem tabela de documentos do empreendimento. |
| Viabilidade econômica | não existe | Nenhuma tela de VGV, custo ou margem. |
| Orçamento por versões | não existe | Nenhuma tela de orçamento. |
| Fila de liberação de projetos | em parte | Controle de projetos v1 (`projeto_entrega`, DDL 84): para quem cada folha foi liberada, só com nomes ativos do TRC, reentregas em destaque e dashboard. Não tem revisão da folha nem estados de liberação. |
