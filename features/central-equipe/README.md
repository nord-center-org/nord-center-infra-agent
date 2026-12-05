# Central da Equipe

| | |
|---|---|
| Slug | `central-equipe` |
| Status | ativa |
| Versão atual | [v2](v2.md) |
| Repositórios | nord-tool-scripts-sql, nord-tool-backend, nord-tool-frontend |
| Onde no app | Menu > Visão Geral > Central da Equipe (`/central-equipe`) |

## O que faz

Uma tela em que o Nicolas vê a equipe trabalhando num **escritório isométrico** (direção visual da Lívia Guedes), com cada integrante animado na própria mesa: Rodolfo, Lívia Guedes, Helena Cifra, Bento Vilar, Tomás Nogueira e Clara Sampaio.

Ao tocar num integrante, aparecem o nome, o cargo e o crachá com a história. A tela também tem uma visão em lista de cards.

Na v1, os status são **simulados**, com o selo sempre visível **"Cenas ilustrativas"**. Os avatares são **provisórios** até o Nicolas decidir quem produz as artes; só a imagem da Lívia Guedes existe e é a referência oficial.

## Entregas (v2)

Para ADMIN da Central, a visão **Entregas** mostra as implementações entrando: PRs abertos (com CI) e mesclados de
cada repositório da organização e as Actions (builds e deploys), lidos do GitHub só para leitura e atualizados a cada
15 s. Ver [v2](v2.md).

## Regras de negócio vigentes

Ainda não implementadas. As regras planejadas estão em [v1](v1.md):

- **Selo:** "Cenas ilustrativas" sempre visível e sem fechar; todo status começa com "Cena:"; um card nunca mistura cena com status real. _(v1)_
- **Máquina de estados:**
  - executando → Trabalhando (No Prumo);
  - mais de 2 min sem evento → Analisando;
  - mensagem ou tarefa concluída → Interagindo (vitória de 2 s). _(v1)_
- **Avatares:**
  - a produção está pendente de decisão do Nicolas;
  - quem não tem arte usa o avatar provisório animado (cor + iniciais), desenhado no navegador;
  - nenhum agente gera avatar. _(v1)_
- **Cena isométrica:** fundo WebP de 1200×800 (< 180 KB) + personagens por coordenadas percentuais e spritesheets em 3 estados; a cena pausa fora da tela e de 12 a 15 fps no celular. _(v1)_
- **Limites:**
  - 2,5 MB de animações na tela e 6 animações simultâneas;
  - "Menos movimento" deixa tudo parado e abre a Lista. _(v1)_
- **Acesso:** módulo `CENTRAL_EQUIPE`: LEITURA vê; ADMIN edita as fichas, envia os arquivos e posiciona os personagens. _(v1)_

## Onde está no código

Planejado (ver [v1](v1.md)):

- **SQL:** `central_integrante`, `central_avatar` e `central_evento` (esta última para a v2, com status real).
- **Backend:** `/central-equipe/...`, com validação de WebP, Lottie, PNG e spritesheet.
- **Frontend:**
  - `pages/CentralEquipe.tsx`;
  - `components/centralEquipe/`;
  - `utils/centralEquipe/` (estadoAvatar, cenas, balão, orçamento).

## Versões

| Versão | Data | Resumo | Branch | PRs |
|---|---|---|---|---|
| [v1](v1.md) | 2026-12-05 | Especificação: escritório isométrico na Visão Geral, fichas da equipe, avatares animados com provisório, cenas ilustrativas | `feature-central-equipe` | infra (spec) |
| [v2](v2.md) | 2026-12-05 | Entregas: PRs e Actions do GitHub ao vivo, só leitura, para ADMIN da Central | `feature-central-equipe-v2` | [backend#175](https://github.com/nord-center-org/nord-tool-backend/pull/175), [frontend#310](https://github.com/nord-center-org/nord-tool-frontend/pull/310) |

## Correções

| Data | Branch | O que foi corrigido | PRs |
|---|---|---|---|

## Dependências e impactos

- [Lugia](../lugia/README.md): a fila de orquestração é a fonte do status real (v2).
- [Acessos](../acessos/README.md): novo módulo `CENTRAL_EQUIPE`.
- [Aparência](../aparencia/README.md): a opção "Menos movimento" é respeitada.
