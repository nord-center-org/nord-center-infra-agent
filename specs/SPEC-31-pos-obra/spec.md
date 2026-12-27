# SPEC-31 — Spec

> Proposta do plano unificado do NordTool (dezembro de 2026). A situação atual ainda não foi conferida no código: confira antes de escrever o plano de implementação (policies/specs.md, seção 3).

**No MVP:** não.

**Origem:** Cap. 6, rodada 2 (q14).

**O que é:** Assistência técnica com garantia e SLA, manutenção preventiva, condomínio, locação e venda, mais uma versão simplificada do controle de obras para reformas do próprio condomínio. Plano Pós-obra vendável a administradoras.

**Situação atual:** a conferir no código ao planejar.

**O que fazer:**

1. Assistência reaproveitando o motor do SAC, com público externo.
2. Plano preventivo por sistema.
3. Condomínio como conta própria, com transição formal da construtora.
4. Obras do condomínio com cronograma, diário, fotos, orçamento e contratos.

**Critérios de aceite:**

- Um chamado de assistência segue da abertura ao aceite com prazo de garantia.
- Um condomínio controla uma reforma sem ter o plano Construtora.

**Depende de:** SPEC-21, SPEC-09.

## Situação atual conferida (2026-12-27)

Conferido em `develop` do backend (`fdc69e0`) e do frontend (`b616981`).

| Ponto do plano | Conferido | Observação |
|---|---|---|
| Motor do SAC | sim | SAC v6 em `/sac`: chamados com tipo, conversa, prints, status, reabertura em 7 dias, notificações e esteira. Hoje é só o canal interno de pedidos ao NordTool. |
| Assistência técnica com público externo | não existe | Nenhuma rota pública de chamado. |
| Manutenção preventiva | não existe | Nenhuma tela nem tabela. |
| Condomínio como conta | não existe | Chega com a conta da SPEC-21 e os tipos da SPEC-25. |
| Obras do condomínio | em parte | As telas de Obras existem; falta liberar uma versão reduzida para a conta de condomínio. |
