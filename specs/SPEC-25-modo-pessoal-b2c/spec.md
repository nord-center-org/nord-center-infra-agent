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

## Situação atual conferida (2026-12-27)

Conferido em `develop` do backend (`fdc69e0`) e do frontend (`b616981`).

| Ponto do plano | Conferido | Observação |
|---|---|---|
| Modelo de `conta` da SPEC-21 | não existe | Chega com a SPEC-21 E01; o tipo entra na mesma tabela. |
| Cadastro pela própria pessoa | sim | `POST /auth/cadastro` (`CadastroServiceImpl`) cria a pessoa ativa no perfil Básico, sem aprovação, com e-mail por confirmar. |
| Módulos pessoais por pessoa | sim | `EscopoDono` e `id_usuario_dono` (lotes 110 e 111 e tabelas de treino, acadêmico, mapa mental, cronograma pessoal e caixinha). A SPEC-21 manteve esses módulos fora da conta (respostas da P1 e da P2). |
| Aprovação em etapas | em parte | Não há fluxo genérico de aprovação. Há liberação por cargo nas chaves (`ControleChavesWriteController`), status de aprovação nas FVs e "Liberado para" nos projetos. |
| Convites e papéis | não existe | Chegam com a SPEC-21 E08 e E09. |
