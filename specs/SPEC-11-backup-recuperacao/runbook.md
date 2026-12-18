# SPEC-11 — Visão geral da recuperação do banco

Resumo público do backup e da restauração do NordTool. O passo a passo completo, com comandos, fica no runbook do repositório `nord-tool-scripts-sql`, em [`docs/RESTAURACAO.md`](https://github.com/nord-center-org/nord-tool-scripts-sql/blob/develop/docs/RESTAURACAO.md), acessível só para a equipe (SPEC-11, P7). Esta página não tem nomes de bucket, hosts nem chaves.

## Metas (P5)

- **RPO:** até 24 horas. O backup é diário, de madrugada.
- **RTO:** até 2 horas no MVP, ajustado ao tempo que o teste mensal de restauração mede.

## As três cópias (regra 3-2-1, P9)

| Cópia | Onde | Quem mantém |
|---|---|---|
| 1 | o banco em uso, no Railway | a plataforma |
| 2 | dump diário criptografado num bucket de outro provedor, com trava contra exclusão: 7 dias, mais 4 semanais e 12 mensais | workflow `Backup` (E01) |
| 3 | o dump semanal mais recente, baixado todo mês para o computador de cada dono | os donos (runbook, "Cópia dos donos") |

## Como a gente sabe que funciona

- **Todo dia:** o vigia confere se o backup do dia existe e se o tamanho está normal (E03).
- **Todo mês:** um teste restaura o último dump num banco descartável, confere as tabelas principais e mede o tempo (E02).
- **Uma vez por versão do runbook:** alguém que não o escreveu faz o ensaio do zero (E04, P8).
- **Quando algo falha:** abre a issue "Backup com falha" no `nord-tool-scripts-sql`, e o GitHub avisa por e-mail.

## Quando usar

Banco do Railway perdido, corrompido ou com dados apagados por engano. Nesses casos, siga o runbook completo:

1. Escolha o dump.
2. Confira a soma e descriptografe com a chave privada, que só os donos têm.
3. Restaure num banco novo.
4. Confira as tabelas.
5. Aponte o backend para o banco novo.
6. Registre o que aconteceu.

## Ensaio

| Data | Quem executou | Tempo total | Resultado |
|---|---|---|---|
| _pendente_ | Bento ou Rodolfo (P8) | — | — |
