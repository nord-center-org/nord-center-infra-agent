# Domínio do e-mail transacional (SPEC-38 E05)

Passo a passo para o Nicolas ligar o domínio do NordTool ao Resend, o provedor escolhido no [ADR-019](../decisions.md). Pré-requisito: o domínio registrado (passo 1 da E05, decisão do dono, junto da primeira venda). Até lá, o envio continua pelo SMTP de hoje e nada aqui precisa ser feito.

Conferido na documentação do Resend em 2026-12-18:
- [domínios](https://resend.com/docs/dashboard/domains/introduction);
- [DMARC](https://resend.com/docs/dashboard/domains/dmarc);
- [erros da API](https://resend.com/docs/api-reference/errors).

Nenhuma chave, senha ou valor de DKIM vai para este repositório. Os valores ficam só no painel do Resend, no DNS e nas variáveis do Railway.

## 1. Adicionar o domínio no Resend

1. No painel do Resend, abra **Domains → Add Domain** e informe o domínio do NordTool.
2. O Resend gera os registros para esse domínio na aba **Records**:
   - o DKIM, um registro TXT (o painel mostra o nome exato);
   - o SPF e o MX de retorno, no subdomínio de Return-Path, que por padrão é `send`.
3. Os valores e a prioridade do MX mudam de conta para conta. **Copie e cole exatamente o que o painel mostrar**: não digite à mão nem use valores de exemplo.

## 2. Criar os registros no DNS

No painel do DNS do domínio, crie cada registro da aba Records do Resend com o mesmo tipo, nome e valor.

- **Cloudflare** (se o DNS estiver lá): todo registro do Resend fica como **DNS only**, com a nuvem cinza. Um registro com proxy (nuvem laranja) quebra a verificação.
- Se o domínio já tiver um SPF na raiz (de outro serviço), não o substitua. O SPF do Resend fica no subdomínio `send` e não conflita com ele.
- **DMARC:** crie também um TXT em `_dmarc` com o valor abaixo, trocando `<domínio>` pelo domínio real:

  ```
  v=DMARC1; p=none; rua=mailto:dmarc@<domínio>;
  ```

  O `rua` recebe os relatórios diários. Pode ser um alias do e-mail de contato do domínio (SPEC-20 P2).

## 3. Verificar o domínio

1. No Resend, peça a verificação do domínio na tela dele. Costuma levar até 15 minutos, mas pode levar até 72 horas.
2. **Conferir:** o domínio aparece como **Verified** no painel do Resend.
3. Enquanto o domínio não estiver verificado, o Resend recusa o envio com 403. O adaptador do backend trata esse erro como falha temporária, então os e-mails ficam na fila e saem depois da verificação, sem se perder.

## 4. Remetente e ativação (passos 3 e 4 da E05)

Nas variáveis do backend no Railway:

| Variável | Valor | Observação |
|---|---|---|
| `NORD_EMAIL_API_KEY` | a chave da API do Resend | Fica só no Railway (E04, passo 2). Nunca no chat nem no repositório. Use uma chave com permissão só de envio. |
| `NORD_MAIL_FROM` | `nao-responda@<domínio>` | Remetente transacional. O nome exibido, "NordTool", o backend põe sozinho. |
| `NORD_EMAIL_PROVEDOR` | `RESEND` | Liga o adaptador por API. |

1. Troque `NORD_EMAIL_PROVEDOR` por último, depois que a chave e o remetente estiverem salvos.
2. Faça um cadastro de teste no NordTool. **Conferir:** o e-mail de confirmação chega e aparece na lista de e-mails enviados do painel do Resend.
3. **Voltar atrás:** `NORD_EMAIL_PROVEDOR=SMTP` volta para o SMTP sem deploy de código. O Railway só reinicia o serviço.

## 5. Endurecer o DMARC

1. Deixe `p=none` por duas semanas e acompanhe os relatórios do `rua`.
2. Sem falha de alinhamento nesse período, troque para:

   ```
   v=DMARC1; p=quarantine; rua=mailto:dmarc@<domínio>;
   ```

3. Mais tarde, com confiança, o Resend sugere `p=reject`. É opcional e fica para depois do MVP.

## Como a fila reage aos erros do Resend

| Resposta da API | O que o backend faz |
|---|---|
| 2xx | `ENVIADO`; os parâmetros cifrados são apagados. |
| 400 ou 422 (campo, endereço ou anexo inválido) | `FALHOU` sem nova tentativa: repetir não resolve. |
| 401 ou 403 (chave ausente, inválida ou suspensa; domínio não verificado) | Nova tentativa em 1, 5, 15 e 60 minutos: corrigida a configuração, a fila retoma. |
| 429 (limite por segundo, cota diária ou mensal) | Nova tentativa: o excedente sai depois, sem se perder. |
| 5xx, timeout (10 s) ou rede | Nova tentativa. |

Depois de 5 tentativas sem sucesso, a linha fica `FALHOU`. A SPEC-06 alerta quando há linhas pendentes há mais de 15 minutos.

## Depois da ativação (passo 5 da E05)

A IA envia os avisos para contas de teste no Gmail, no Outlook, no Yahoo e numa caixa corporativa. Ela registra no PR os cabeçalhos `Authentication-Results` de cada caixa, que precisam mostrar `spf=pass`, `dkim=pass` e `dmarc=pass`. Depois, um PR do backend remove a configuração do Gmail e deixa só o SMTP genérico, para emergência.
