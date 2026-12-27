# SPEC-35 — Spec

> Proposta do plano unificado do NordTool (dezembro de 2026). A situação atual ainda não foi conferida no código: confira antes de escrever o plano de implementação (policies/specs.md, seção 3).

**No MVP:** não.

**Origem:** Cap. 8, rodada 4 (q04, q05).

**O que é:** O personal assina o Fitness no modo empresa e cadastra os alunos; o aluno convidado vê só o treino passado. Para usar dieta, registro de carga e o resto, o aluno assina o Fitness pessoal. Inclui a vitrine do marketplace no Fitness.

**Situação atual:** a conferir no código ao planejar.

**O que fazer:**

1. Papel de aluno com acesso mínimo.
2. Preço por faixa de alunos.
3. Dados de saúde só com autorização do aluno.

**Critérios de aceite:**

- O aluno convidado não acessa nada além do treino.

**Depende de:** SPEC-25.

## Situação atual conferida (2026-12-27)

Conferido em `develop` do backend (`fdc69e0`) e do frontend (`b616981`).

| Ponto do plano | Conferido | Observação |
|---|---|---|
| Treinos por pessoa | sim | `TreinoReadController` e `TreinoWriteController` (`/treinos`, `/treinos/sessoes`); tela `pages/Treinos.tsx` com fichas, calendário, histórico e Modo Treino. |
| Dados de saúde | sim | Dieta (perfil, pratos e receitas) e medidas corporais em `TreinoSaudeReadController` e `TreinoSaudeWriteController`, por dono (`TreinoSaudeRepositoryImpl`). |
| Personal, aluno e compartilhamento | não existe | Nenhum papel de aluno nem envio de ficha para outra pessoa. |
| Preço por faixa de alunos | não existe | Depende do serviço de limites da SPEC-21 E10 e da SPEC-22. |
| Vitrine do marketplace | não existe | Depende da SPEC-32. |
