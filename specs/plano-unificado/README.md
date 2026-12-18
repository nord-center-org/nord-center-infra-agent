# Plano unificado do NordTool

Camada de produto e de regras de negócio do NordTool, fechada em dezembro de 2026 depois de seis rodadas de decisão com os donos. A parte técnica continua no plano de specs de 26/11/2026 ([todas-as-specs.md](../todas-as-specs.md)). Este documento:

- registra as decisões de produto e de negócio;
- diz em que spec existente cada uma entra;
- propõe as SPEC-25 a SPEC-38 para o que só ele tem;
- lista os pontos em que as rodadas decidiram diferente do plano de specs, que esperam a aprovação do responsável.

A divisão do trabalho entre a Helena e o Bento está em [divisao-do-trabalho.md](divisao-do-trabalho.md).

## Decisões das rodadas

### Estratégia e escopo
- Os cinco nichos (Obras, Pessoal, Fitness, Músicos e Games) estreiam juntos na Central, cada um com demonstração. Só Obras cobra no começo; os outros ligam a cobrança quando passam nas portas de qualidade.
- Monólito modular com coortes (SPEC-09) e rotas canônicas (`/obras`, `/pessoal`…); subdomínios depois.
- Ordem dos nichos depois de Obras: Pessoal, Músicos, Fitness, Games (Games grátis pode vir antes).
- Sem datas: cada fase termina quando passa nos critérios.
- Custo zero até o primeiro cliente pagar. O Railway atual vira produção; desenvolvimento e testes no localhost.

### Obras
- Atender da construtora e incorporadora inteira ao engenheiro autônomo, com os processos da Cury como base e ajustes por cadastro.
- Modo pessoal (B2C) e modo empresa (B2B), com troca de pessoal para empresa (SPEC-25).
- Hierarquia cadastrável e Escadinha configurável junto com a SPEC-21 (SPEC-26).
- Offline no canteiro (SPEC-27); RTE, diário com aceite no app e aceite do morador (SPEC-28).
- Sistema autossuficiente, sem depender do Sienge: suprimentos e contratações (SPEC-29).
- Pré-obra mínima mais viabilidade econômica; orçamento e projetos com fila de liberação (SPEC-30).
- Pós-obra completo, mais as obras do próprio condomínio (SPEC-31).
- Planos Campo (autônomo), Construtora e Pós-obra.
- Piloto só com dados fictícios até o fim da F1; depois os usuários amigos da Cury, sem cobrança.

### Comercial
| Plano | Preço mensal |
|---|---|
| Pessoal | R$ 14,90 |
| Fitness | R$ 11,90 |
| Músicos | R$ 14,90 |
| Obras Campo (autônomo) | R$ 29,90 |
| Obras Construtora (1 obra e 10 usuários; obra a mais R$ 99,90; usuário a mais R$ 9,90) | R$ 239,90 |
| Eventos (módulo) | R$ 9,90 |

- Regra de preço: cerca de 40% abaixo da concorrência, mais a taxa, somada por dentro: valor final = (líquido + taxa fixa) ÷ (1 − taxa %). Com o gateway (cerca de R$ 2 por Pix), os pessoais passam a R$ 16,90.
- Anual com dois meses de desconto; combo de 10% (2 nichos) a 25% (5 nichos); trabalho social com 40%; desconto para membros de construtora; empresa paga nicho pessoal por assento.
- Cupons de parceria, código de indicação por usuário e campanhas aprovadas pelos donos (SPEC-33).
- Marketplace de todos os nichos, com split e comissão de cerca de 10% (SPEC-32).
- Devolução integral em 7 dias para pessoa e empresa; depois, cancela no fim do ciclo.
- Atraso: 7 dias normais, acesso reduzido até o fim do 1º mês, depois só leitura e exportação.
- Conta parada: quem já pagou tem os dados apagados após 3 anos (pessoa) ou 5 anos (empresa), com avisos.
- Uma sessão por vez: o novo aparelho derruba o anterior, com aviso e liberação de uso simultâneo pelo SAC; ADMs sem limite (SPEC-12).

### Nichos pessoais
- Pessoal estreia sem saúde; o Casamento vira o módulo Eventos (SPEC-34).
- Fitness com personal trainer no modo empresa (SPEC-35).
- Músicos: banda como empresa, VS confirmado, espaço extra vendido à parte (SPEC-36).
- Games: qualquer idade com as proteções do ECA Digital, moderação automática, emuladores só para liberados, 19 nomes novos (SPEC-37).

### Operação
- IA só para ADMs por enquanto.
- Só os dois donos liberam pagamentos e acessos; um deles é o encarregado de dados.
- A Helena redige os termos; um advogado revisa antes da primeira venda.
- Rastreamento de erros no plano gratuito (SPEC-06); lista de espera e conteúdo orgânico antes de lançar.
- E-mail transacional com domínio próprio (SPEC-38).
- Domínio e Cloudflare com a primeira venda (SPEC-17).
- Backup no bucket da SPEC-11, no plano gratuito.

## Diferenças em relação ao plano de specs (aguardam o responsável)

Estes pontos foram decididos nas rodadas de um jeito diferente do plano de specs. Nada foi mudado nas specs existentes: cada um vira uma pergunta no `decisoes.md` da spec quando ela for planejada.

| Ponto | Rodadas | Plano de specs |
|---|---|---|
| Escopo da estreia | Cinco nichos com demonstração; só Obras cobra | MVP vende só Obras para empresas |
| Porta de entrada | Demonstração de 2 horas, sem cadastro | Plano gratuito de 15 min/dia (SPEC-23) |
| Recebimento | Pix direto no CPF até haver volume | Asaas com CNPJ antes de vender (SPEC-22) |
| Atraso | 7 dias, acesso reduzido até o fim do 1º mês, depois só leitura | 7 dias e depois só leitura (SPEC-22) |
| Mesclagem | Pré-autorização para PRs verdes e revisados pelo outro agente | Nível 0 (SPEC-01, `policies/autonomia.md`) |

A mudança de nível de autonomia segue `policies/autonomia.md`: o responsável decide num PR que altera `config/autonomia.json`. Até lá, vale o nível 0.
