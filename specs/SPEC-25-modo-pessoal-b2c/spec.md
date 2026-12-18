# SPEC-25 — Spec

> Proposta do plano unificado do NordTool (dezembro de 2026). A situação atual ainda não foi conferida no código: confira antes de escrever o plano de implementação (policies/specs.md, seção 3).

**No MVP:** não.

**Origem:** Cap. 6 do plano unificado, rodada 2 (q04).

**O que é:** Toda conta nasce pessoal (B2C) ou empresa (B2B), e as funções se comportam de forma diferente em cada modo: no pessoal não há convite nem papéis, e a mesma pessoa registra e aprova; na empresa há papéis e aprovação em etapas. A conta pessoal vira empresa a qualquer momento, levando os dados; o caminho de volta só com uma pessoa e confirmação.

**Situação atual:** a conferir no código ao planejar.

**O que fazer:**

1. Estender o modelo de `conta` da SPEC-21 com o tipo (pessoal ou empresa).
2. Regras por modo no serviço de entitlements (aprovação em etapas só na empresa).
3. Fluxo de troca de pessoal para empresa, com o dono virando administrador e os dados preservados.
4. Telas: escolha do modo no cadastro e botão de virar empresa.

**Critérios de aceite:**

- Uma conta pessoal usa Obras Campo sem convite nem papéis.
- A troca para empresa mantém todos os dados e libera convites.
- A guarda de isolamento da SPEC-21 continua verde nos dois modos.

**Depende de:** SPEC-21.
