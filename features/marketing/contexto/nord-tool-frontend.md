# Marketing — frontend (nord-tool-frontend)

<!-- Retrato atual da feature neste repositório. Regras em policies/features.md, seção 4. -->

| | |
|---|---|
| Feature | [`marketing`](../README.md) |
| Atualizado na versão | [v4](../v4.md) (primeiro registro do contexto) |

## Rotas e telas

| Rota | Página | Quem vê | O que mostra |
|---|---|---|---|
| `/gestao/marketing` | `src/react-app/pages/Marketing.tsx` | acesso `MARKETING` | Abas Painel, Gerar peça, Publicar e Contas |
| `/gestao/marketing/conectar` | `src/react-app/pages/MarketingConectar.tsx` | acesso `MARKETING` | Volta do login da rede |

## Componentes

- `components/marketing/GerarPromocao.tsx`: gerador no navegador (v2).
- `components/marketing/FilaRenderPromocional.tsx`: produção em segundo plano (v2).
- `components/marketing/EstudioIa.tsx`: Estúdio IA (v4), na aba Gerar peça, com os selos de licença, o pedido, as gerações e "Usar para publicar".

## Services e chamadas de API

| Função | Arquivo | Endpoint |
|---|---|---|
| `marketingService.*` | `src/react-app/services/MarketingService.ts` | redes, conexão, contas, mídias, publicações e painel |
| chamadas diretas | `components/marketing/FilaRenderPromocional.tsx` | `/marketing/renderizacoes` |
| chamadas diretas | `components/marketing/EstudioIa.tsx` | `/marketing/ia`, `/marketing/ia/geracoes` e `/marketing/ia/geracoes/{id}/arquivos/0` |

## Estados do Estúdio IA (v4)

- **Sem acesso ou backend antigo:** a seção não aparece.
- **Desligado:** aviso âmbar e Gerar desabilitado.
- **Gerando:** a lista se atualiza a cada 8 s enquanto houver geração na fila.
- **Erro:** mensagem do servidor abaixo do formulário; a geração com falha mostra o motivo.
- **Pronto:** Ver prévia, Baixar e, no vídeo, Usar para publicar.

## Testes

- `utils/marketing.test.ts`, `utils/marketingPromo.test.ts` e `utils/marketingIa.test.ts` (v4), cadastrados em `scripts/testar-suite.txt`.

## Cuidados

- O app Android é uma WebView: o Estúdio IA chega sem APK novo.
- Novidade da v4 em `utils/novidades.ts` (`2026-12-28-marketing-estudio-ia`).
