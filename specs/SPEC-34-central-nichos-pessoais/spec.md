# SPEC-34 — Spec

> Proposta do plano unificado do NordTool (dezembro de 2026). A situação atual ainda não foi conferida no código: confira antes de escrever o plano de implementação (policies/specs.md, seção 3).

**No MVP:** não.

**Origem:** Cap. 5, 7 e 12; rodadas 1, 3, 4 e 6.

**O que é:** Os cinco nichos aparecem na Central, cada um com demonstração de 2 horas (sem cadastro, com limite por aparelho, dados levados para a conta se assinar no prazo). Pessoal estreia sem a parte de saúde; o Casamento vira o módulo Eventos, vendido à parte para pessoa e empresa.

**Situação atual:** a conferir no código ao planejar.

**O que fazer:**

1. Página da Central com os nichos e a demonstração de cada um.
2. Demonstração isolada no servidor, apagada depois de 2 horas.
3. Módulo Eventos a partir do Casamento.

**Critérios de aceite:**

- A demonstração não gera dado de produção nem direito de uso.
- Quem assina dentro das 2 horas leva o que montou, uma vez só.

**Depende de:** SPEC-21.

## Situação atual conferida (2026-12-27)

Conferido em `develop` do frontend (`b616981`) e do backend (`fdc69e0`).

| Ponto do plano | Conferido | Observação |
|---|---|---|
| Os cinco nichos aparecem na Central | não existe | Não há Central de nichos. O início (`Home.tsx`) mostra cards por grupo do menu (`CARDS_DO_INICIO` em `utils/navegacao.ts`): Ferramentas, Pessoal, Estúdio e divulgação e os cinco grupos da obra. A Central da Equipe (`/central-equipe`) é outra coisa e continua. |
| As telas dos nichos já existem | sim | As rotas do [mapa de navegação](../plano-unificado/mapa-navegacao-nichos.md) estão em `App.tsx`. Treinos e Games estão hoje no grupo Pessoal; Estúdio divide o grupo com Marketing. |
| Menu, início e busca usam a mesma lista | sim | `GRUPOS_NAVEGACAO`, `gruposPermitidos` e `buscarNoMenu` em `utils/navegacao.ts`, filtrados por `podeAbrirRota`. |
| Pessoal sem a parte de saúde | em parte | A saúde só existe dentro de Treinos (dieta e medidas em `components/treinos`, `TreinoSaudeService.ts`). Pessoal fica sem saúde quando Treinos vai para Fitness. |
| Demonstração sem cadastro e por aparelho | não existe | Nenhuma rota cria dados sem login (`SecurityConfig`, lista de `permitAll`). O registro de aparelho que existe (`/auth/aparelho`) é do app Android e exige conta. |
| Dados levados para a conta | não existe | Ainda não há conta da SPEC-21 nem assinatura da SPEC-22. |
| Casamento como módulo | sim | `Modulo.CASAMENTO`, tela `/gestao/casamento` e `CasamentoRepositoryImpl` (configuração, convidados, fornecedores, marcos, artes, anexos e painel). Os dados são da equipe para todos os perfis menos o Básico, que vê só os próprios (`EscopoDono`, flag `nord.dados.por.dono.basico.habilitado`). |
