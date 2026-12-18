# SPEC-32 — Spec

> Proposta do plano unificado do NordTool (dezembro de 2026). A situação atual ainda não foi conferida no código: confira antes de escrever o plano de implementação (policies/specs.md, seção 3).

**No MVP:** não.

**Origem:** Cap. 12, rodadas 4 (q05) e 5 (q03).

**O que é:** Marketplace aberto a todos os nichos e a vendedores pessoais, com pagamento dentro do app e divisão automática (split) pelo gateway: o comprador paga, o vendedor recebe e a comissão de cerca de 10% fica com o NordTool. O NordTool nunca segura dinheiro de terceiros.

**Situação atual:** a conferir no código ao planejar.

**O que fazer:**

1. Vendedor como subconta verificada no gateway (CPF ou CNPJ).
2. Anúncios por nicho, denúncia e lista de produtos proibidos.
3. Split e conciliação diária pelo mesmo padrão de webhooks da SPEC-22.
4. Publicidade e afiliado sempre marcados.

**Critérios de aceite:**

- Uma venda de teste no sandbox divide o valor certo entre vendedor e NordTool.
- Nenhuma sugestão usa dado sensível.

**Depende de:** SPEC-22.
