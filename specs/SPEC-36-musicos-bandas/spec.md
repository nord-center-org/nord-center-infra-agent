# SPEC-36 — Spec

> Proposta do plano unificado do NordTool (dezembro de 2026). A situação atual ainda não foi conferida no código: confira antes de escrever o plano de implementação (policies/specs.md, seção 3).

**No MVP:** não.

**Origem:** Cap. 9, rodada 4 (q06, q07, q08).

**O que é:** Banda, ministério ou igreja como conta empresa; trabalho social com 40% de desconto; VS confirmado como sequência multipista ao vivo, sem clonagem de voz; limites de armazenamento atuais no plano básico e espaço extra vendido à parte.

**Situação atual:** a conferir no código ao planejar.

**O que fazer:**

1. Conta de banda com integrantes como equipe.
2. Limites de armazenamento por plano e venda de espaço extra.
3. Modo Palco seguindo o VS.

**Critérios de aceite:**

- Um integrante vê o repertório da banda e nada das contas pessoais dos outros.

**Depende de:** SPEC-25.

## Situação atual conferida (2026-12-27)

Conferido em `develop` do backend (`fdc69e0`) e do frontend (`b616981`).

| Ponto do plano | Conferido | Observação |
|---|---|---|
| Repertório por pessoa | diferente | Desde a v16, toda pessoa logada vê, abre e edita as músicas e criações de todas; fica registrado quem criou e quem mexeu por último, e só quem criou exclui (`RepertorioServiceImpl`). |
| Limites de armazenamento | sim | 300 MB por pessoa (`NORD_REPERTORIO_COTA_MB`), até 300 músicas, 200 criações e áudio de até 15 MB conferido pelo conteúdo. A cota conta para quem criou. |
| Compartilhar cifra | sim | Cópia para outras pessoas ativas, sem o áudio, com limite por envio e por dia (v12). |
| Banda e integrantes | não existe | Chega com a conta de empresa da SPEC-25 e os papéis e convites da SPEC-21. |
| Modo Palco e VS | não existe | Há player, cifra rolando e motor de áudio no Estúdio (`components/repertorio/`), mas não há sequência multipista nem modo de show. |
