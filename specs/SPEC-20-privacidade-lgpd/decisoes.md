# SPEC-20 — Decisões

<!-- Uma decisão integrada não é apagada: se mudar, uma nova entrada registra o que mudou e por quê. -->

## Tomadas no plano de origem

### D1 — Texto validado por pessoa antes de publicar

- **Decisão:** a parte técnica é do dev; o texto das políticas é validado por alguém da área jurídica antes de ir ao ar.
- **Por quê:** política de privacidade e termos têm efeito legal.
- **Alternativas descartadas:** publicar o rascunho gerado (risco legal).
- **Decidido por:** zzNICK (plano de specs, 26/11/2026)

### D2 — MVP parcial

- **Decisão:** no MVP entram os textos, o aceite, a exportação e a exclusão; retenção automática e registro de tratamento vêm depois.
- **Por quê:** é o mínimo para abrir o sistema a clientes de fora com os direitos da LGPD atendidos.
- **Alternativas descartadas:** a spec inteira antes do lançamento.
- **Decidido por:** zzNICK (plano de specs, item 12 do MVP; item 13 da divisão do trabalho)

## Tomadas durante o planejamento e a implementação

### D3 — Inventário de dados antes de qualquer texto ou código

- **Decisão:** a E01 começa por um inventário (tabela, finalidade, base legal, compartilhamento, retenção, exportação e exclusão), sem dado real.
- **Por quê:** a política descreve o inventário; a exportação e a exclusão percorrem o inventário. Sem ele, cada parte acharia os dados por conta própria e alguma ficaria de fora (66 dos 107 DDL têm `id_usuario`).
- **Alternativas descartadas:** escrever a política a partir da lista de módulos (deixa de fora tabelas de apoio).
- **Decidido por:** agente (Claude Code)

### D4 — Exclusão anonimiza o que a empresa precisa manter

- **Decisão:** dados dos módulos pessoais são apagados; registros da empresa em que a pessoa aparece (vistorias, diários) ficam com o autor anonimizado.
- **Por quê:** apagar uma vistoria quebra o histórico da obra, que é da empresa; manter o nome contraria o pedido do titular.
- **Alternativas descartadas:** apagar tudo (perde dado da empresa); só desativar o usuário (não atende a exclusão).
- **Decidido por:** agente (Claude Code), sujeito à P4

## Perguntas ao responsável

### P1 — Quem revisa os textos, já que o jurídico pago seria custo adicional?

- **Contexto:** a spec pede revisão jurídica. A regra é não ter custo adicional. Advogado pago é custo; sem revisão, há risco legal.
- **Recomendação:** duas revisões separadas, sem misturar uma com a outra:
  - **revisão de produto:** o Nicolas confere se o texto descreve o que o NordTool faz de verdade, com base no inventário da E01 e nos guias públicos da ANPD;
  - **revisão jurídica:** etapa própria, com o caminho sem custo procurado primeiro (por exemplo, núcleo de prática jurídica de faculdade). Se só houver caminho pago, quem decide é o Nicolas; a revisão não fica condicionada à receita da primeira venda.
  - Enquanto a revisão jurídica não acontecer, a página mostra que é uma versão provisória ainda não revisada por advogado. O texto provisório nunca aparece como definitivo.
- **Revisão do Bento (#249):** pediu exatamente essa separação e que a revisão jurídica não dependa da receita. Recomendação ajustada.
- **Decidir em:** E01
- **Resposta:** duas revisões separadas, como na recomendação: a de produto, feita pelo Nicolas sobre o inventário da E01 e os guias públicos da ANPD; e a jurídica, em etapa própria, procurando primeiro um caminho sem custo (se só houver caminho pago, o Nicolas decide). Até a revisão jurídica, a página se apresenta como versão provisória não revisada por advogado. Decisão do Nicolas, repassada pelo Rodolfo no chat: usar a recomendação (2026-12-18, zzNICK)

### P2 — Quem é o encarregado (DPO) e qual o contato público?

- **Contexto:** a LGPD exige que a política indique o encarregado e um canal de contato.
- **Recomendação:** o Nicolas como encarregado, com um e-mail de contato dedicado do domínio do NordTool (não o pessoal), criado junto com o e-mail transacional (SPEC-38).
- **Decidir em:** E01
- **Resposta:** o Nicolas é o encarregado, com um e-mail de contato dedicado do domínio do NordTool (não o pessoal), criado junto com o e-mail transacional (SPEC-38); até lá, a política indica o encarregado e diz que o canal será publicado com o domínio. Decisão do Nicolas, repassada pelo Rodolfo no chat: usar a recomendação (2026-12-18, zzNICK)

### P3 — O aceite guarda IP e navegador?

- **Contexto:** guardar IP e navegador reforça a prova do aceite, mas é dado pessoal a mais (minimização).
- **Recomendação:** guardar só usuário, documento, versão e data e hora. O registro de acesso já existe pela autenticação; o aceite dentro de uma sessão autenticada basta como prova.
- **Decidir em:** E02
- **Resposta:** guardar só usuário, documento, versão e data e hora, sem IP nem navegador. Decisão do Nicolas, repassada pelo Rodolfo no chat: usar a recomendação (2026-12-18, zzNICK)

### P4 — Exclusão: qual prazo de arrependimento e o que fica guardado?

- **Contexto:** apagar na hora impede desfazer um engano; um prazo longo atrasa o direito do titular. Algumas coisas a lei obriga a manter (registros de acesso a aplicação por 6 meses, Marco Civil).
- **Recomendação:** 15 dias para cancelar; depois, apagar os dados pessoais, anonimizar o autor nos registros da empresa e manter só os registros de acesso pelo prazo legal.
- **Decidir em:** E05
- **Resposta:** 15 dias para cancelar; depois, apagar os dados pessoais, anonimizar o autor nos registros da empresa e manter só os registros de acesso pelo prazo legal. Decisão do Nicolas, repassada pelo Rodolfo no chat: usar a recomendação (2026-12-18, zzNICK)

### P5 — Exportação e exclusão de uma conta B2B inteira ficam na SPEC-21 E11?

- **Contexto:** a SPEC-21 (multi-tenancy) já prevê na E11 exportar, excluir e restaurar uma conta. A SPEC-20 fala em "exportação e exclusão por conta". Fazer nas duas duplica.
- **Recomendação:** a SPEC-20 cobre a pessoa (titular, qualquer usuário); a conta B2B inteira fica na SPEC-21 E11, reaproveitando o serviço de exportação da E04 desta spec.
- **Revisão do Bento (#249):** concorda com o recorte: direitos da pessoa na SPEC-20 e operação da empresa inteira na SPEC-21 E11, com ações e mensagens distintas na tela.
- **Decidir em:** antes da aprovação
- **Resposta:** a SPEC-20 cobre a pessoa (titular, qualquer usuário); a conta B2B inteira fica na SPEC-21 E11, reaproveitando o serviço de exportação da E04 desta spec. Decisão do Nicolas, repassada pelo Rodolfo no chat: usar a recomendação (2026-12-18, zzNICK)

### P6 — Termos de assinatura e DPA: escrever agora e publicar com a SPEC-22?

- **Contexto:** termos de assinatura e DPA só valem quando houver cobrança (SPEC-22) e clientes B2B.
- **Recomendação:** rascunhar na E01, junto com os outros, e publicar quando a SPEC-22 for ao ar. A política de privacidade e os termos de uso vão ao ar antes.
- **Decidir em:** E01
- **Resposta:** rascunhar os termos de assinatura e o DPA na E01, junto com os outros textos, e publicá-los quando a SPEC-22 for ao ar; a política de privacidade e os termos de uso vão ao ar antes. Decisão do Nicolas, repassada pelo Rodolfo no chat: usar a recomendação (2026-12-18, zzNICK)

### P7 — Sem banner de cookies enquanto não houver analytics?

- **Contexto:** hoje o front não usa cookie próprio nem analytics; usa `sessionStorage` (sessão por aba e avisos) e `localStorage` (preferências, filtros e progresso dos games), tudo estritamente necessário ou de preferência do próprio usuário.
- **Recomendação:** sem banner; só a página `/cookies` informando. O banner entra quando a SPEC-06 trouxer RUM ou analytics.
- **Decidir em:** E03
- **Resposta:** sem banner; só a página `/cookies` informando. O banner entra quando a SPEC-06 trouxer RUM ou analytics. A captura de erros do front (SPEC-06 E04) não conta: não guarda nada no navegador nem identifica a pessoa (D2 da SPEC-06). Decisão do Nicolas, repassada pelo Rodolfo no chat: usar a recomendação (2026-12-18, zzNICK)
