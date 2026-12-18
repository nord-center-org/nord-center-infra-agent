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
