# SPEC-29 — Spec

> Proposta do plano unificado do NordTool (dezembro de 2026). A situação atual ainda não foi conferida no código: confira antes de escrever o plano de implementação (policies/specs.md, seção 3).

**No MVP:** não.

**Origem:** Cap. 6, rodada 2 (q13).

**O que é:** Esteira própria, sem depender do Sienge: solicitação de material ou serviço, cotação, pedido, aprovação em etapas; depois, material (ordem de compra e recebimento no almoxarifado) ou mão de obra (minuta, contrato e medições). No modo pessoal funciona sem aprovação em etapas. Não executa pagamento.

**Situação atual:** a conferir no código ao planejar.

**O que fazer:**

1. Cadastro de fornecedores e solicitações ligadas à obra, ao local e ao item do orçamento.
2. Cotação lado a lado e pedido com aprovação por valor e papel.
3. Minuta de contrato por modelo, que vira a base das medições.

**Critérios de aceite:**

- Uma solicitação vira pedido aprovado com histórico de quem aprovou.
- Um contrato gerado alimenta a medição.
- A exportação para o Sienge continua opcional.

**Depende de:** SPEC-21, SPEC-09.

## Situação atual conferida (2026-12-27)

Conferido em `develop` do backend (`fdc69e0`) e do frontend (`b616981`).

| Ponto do plano | Conferido | Observação |
|---|---|---|
| Fornecedores e solicitações | não existe | O cadastro de `empresas` guarda as empresas que trabalham nas obras; não há solicitação, cotação nem pedido. |
| Medições | sim | `MedicaoReadController` e `MedicaoWriteController` (`/medicoes`): contrato, razão social, número, valor, memorial, status e versão (`nrVersao`, 409 se divergente), lançados à mão. A feature ainda não tem registro em `features/`. |
| Aprovação em etapas | não existe | Chega com os papéis da SPEC-21 E08 e as regras por modo da SPEC-25 E02. |
| Exportação para o Sienge | em parte | Não há exportação. A tela de Medições já monta o texto da observação no formato que se digita no Sienge (`moedaSienge` e `observacaoSienge` em `utils/medicoes.ts`), para copiar à mão. |
