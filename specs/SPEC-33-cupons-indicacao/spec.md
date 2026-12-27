# SPEC-33 — Spec

> Proposta do plano unificado do NordTool (dezembro de 2026). A situação atual ainda não foi conferida no código: confira antes de escrever o plano de implementação (policies/specs.md, seção 3).

**No MVP:** não.

**Origem:** Cap. 12, rodadas 3 (q15, q16), 4 (q07) e 5.

**O que é:** Cupons de parceria criados pelo ADM; código de indicação de cada usuário com desconto e até isenção de mensalidades; campanhas propostas pela Helena e aprovadas pelos donos; desconto de trabalho social (40%) e de membros de construtora. Nenhum desconto se soma a outro sem aprovação nem leva o preço abaixo do piso.

**Situação atual:** a conferir no código ao planejar.

**O que fazer:**

1. Cupom com validade, limite de usos, nichos e registro de cada uso.
2. Indicação vale só depois que o indicado paga e passa o prazo de devolução.
3. Painel de campanhas com aprovação dos donos.

**Critérios de aceite:**

- Dois descontos não se somam por acidente.
- Uma indicação com devolução em 7 dias não gera prêmio.

**Depende de:** SPEC-22.

## Situação atual conferida (2026-12-27)

Conferido em `develop` do backend (`fdc69e0`) e do frontend (`b616981`).

| Ponto do plano | Conferido | Observação |
|---|---|---|
| Cupons, indicação e campanhas | não existe | Nenhuma tabela, rota ou tela de desconto no backend nem no frontend. |
| Módulo Marketing | sim, fora do escopo | `MarketingServiceImpl` publica vídeos nas redes da própria pessoa; não tem desconto nem campanha de preço. |
| Planos e faturas | não existe | Chegam com a SPEC-22 (E02 e E03). |
| Trabalho social | planejado em outra spec | A SPEC-36 E03 aprova o pedido e usa um desconto desta spec. |
