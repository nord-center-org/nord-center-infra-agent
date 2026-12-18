# Divisão do trabalho: Helena e Bento

Regra das rodadas: **Helena na plataforma** (conta, cobrança, segurança, banco, infraestrutura e e-mail), **Bento nas telas dos nichos**, e cada um revisa os PRs do outro. Toda spec segue o fluxo de `policies/specs.md`: plano num PR próprio, aprovação do responsável, reserva da etapa e só então o código. Quando uma spec toca os dois lados, o plano divide as etapas e cada etapa tem um dono.

## Ordem (MVP do plano de specs, com as decisões das rodadas)

| # | Spec | Helena | Bento |
|---|---|---|---|
| 1 | SPEC-11 Backup | Plano e implementação inteiros | Revisa |
| 2 | SPEC-01 Regras dos agentes (etapas do MVP) | Etapas de infra, hooks e rulesets | Revisa |
| 3 | SPEC-24 Documentação SDD | Estrutura, policy, templates e `get_feature_context` | Documentação retroativa das funcionalidades do MVP |
| 4 | SPEC-13 Banco (itens 1 a 3) | Inteira | Revisa |
| 5 | SPEC-37 Games: nomes novos | Revisa | Inteira (busca no INPI antes) |
| 6 | SPEC-04 Correções diretas | Backend e containers | Itens do front (sanitização, headers do nginx) |
| 7 | Produção separada (MVP item 7) | Inteira | Revisa |
| 8 | SPEC-03 Java 21 e Spring Boot 4 | Backend | Dependências do front |
| 9 | SPEC-21 Multi-tenancy + SPEC-26 hierarquia | Banco e backend | Cadastro da empresa, convites, troca de conta, telas da hierarquia |
| 10 | SPEC-12 Autenticação e sessão única | Backend | Telas de 2FA, senha forte e aviso de sessão derrubada |
| 11 | SPEC-14 Erro padrão | Backend | Tratamento do erro no front |
| 12 | SPEC-06 Visibilidade mínima | Inteira | Captura de erros no front |
| 13 | SPEC-20 Termos e LGPD | Rascunho dos textos, exportação e exclusão | Telas de aceite, cookies e privacidade |
| 14 | SPEC-38 E-mail transacional | Inteira | Revisa os modelos |
| 15 | SPEC-22 Assinaturas | Backend, webhooks e conciliação | Página de planos e tela Assinatura |
| 16 | SPEC-34 Central e demonstração | Isolamento da demonstração no servidor | Central, páginas dos nichos e demonstração |
| 17 | SPEC-17 Cloudflare | Inteira, com a primeira venda | Revisa |

## Depois do MVP

| Spec | Helena | Bento |
|---|---|---|
| SPEC-25 Modo pessoal (B2C) | Modelo de conta e regras | Telas |
| SPEC-27 a 31 Obras | Backend e banco | Telas |
| SPEC-32 Marketplace e SPEC-33 Cupons | Gateway, split e regras | Telas |
| SPEC-35 Fitness e SPEC-36 Músicos | Contas e limites | Telas |
| SPEC-09 DDD e o restante do plano de specs | Backend | Front (SPEC-05 e SPEC-09 do front) |

## Como acompanhar

- O andamento de cada spec está no painel [todas-as-specs.md](../todas-as-specs.md) (🟢 concluída, 🟡 em aberto, 🔴 bloqueada).
- `node scripts/specs/specs.mjs status SPEC-NN` mostra as etapas, quem reservou e em que branch.
- Os passos que dependem de pessoa (👤: criar conta, token, variável, pagar domínio) param a etapa até o dono confirmar.
