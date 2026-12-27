# SPEC-26 — Spec

> Proposta do plano unificado do NordTool (dezembro de 2026). A situação atual ainda não foi conferida no código: confira antes de escrever o plano de implementação (policies/specs.md, seção 3).

**No MVP:** item 9 (junto da SPEC-21).

**Origem:** Cap. 6, rodadas 2 (q05, q06) e 6 (q02).

**O que é:** Empreendimento, fase, torre, pavimento e unidade viram cadastro, e as fases deixam de ser escritas no código (hoje "Nord 1", "Nord 2" e "Energy" estão fixas na Entrega; torre e pavimento vivem só na Escadinha). O modelo de ciclos da Escadinha fica configurável por construtora, com o padrão atual como modelo pronto. Entra junto com a SPEC-21 porque mexe nas mesmas tabelas: uma migração só, no padrão expandir e contrair.

**Situação atual:** a conferir no código ao planejar.

**O que fazer:**

1. Tabelas da hierarquia com `id_conta` desde o início.
2. Migrar obra, fases e apartamentos atuais para a hierarquia, na conta interna.
3. Entrega lendo as fases do cadastro.
4. Modelo de ciclos da Escadinha por conta, com o padrão atual como semente.

**Critérios de aceite:**

- Nenhuma fase escrita no código da Entrega.
- Duas contas com hierarquias diferentes funcionam lado a lado.
- Os dados atuais aparecem iguais na conta interna depois da migração.

**Depende de:** SPEC-03, SPEC-11.

## Situação atual conferida (2026-12-27)

Conferido em `develop` do backend (`fdc69e0`) e do frontend (`b616981`).

| Ponto do plano | Conferido | Observação |
|---|---|---|
| Fases fixas na Entrega | em parte | No backend, obra e fase já são cadastro (`ObraReadController`, `ObraWriteController`: `/administracao/obras`, `/obras/{id}/fases`, `/obras/vincular-apartamentos`). No frontend continuam fixas: `FASES_LEGADAS` em `utils/contextoObra.ts` (usada enquanto nenhuma obra está configurada, em `useObra.tsx` e `Deliveries.tsx`), o mapa de siglas em `utils/apartamentoNome.ts` e o filtro salvo por nome em `Apartamentos.tsx`. |
| Torre e pavimento só na Escadinha | sim | Torres por obra em `EscadinhaWriteController` (`/escadinha/torres`); pavimento e unidade só no código do apartamento (`N1-01-0101`, lido por `interpretarApartamento`). |
| Modelo de ciclos | diferente | Já é por obra (`PUT /escadinha/modelo`, `EscadinhaServiceImpl.salvarModelo`), não por construtora. |
| Conta nas tabelas | não existe | Chega com a SPEC-21 E01 e E02. |
