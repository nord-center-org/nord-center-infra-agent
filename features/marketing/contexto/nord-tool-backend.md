# Marketing — backend (nord-tool-backend)

<!-- Retrato atual da feature neste repositório. Regras em policies/features.md, seção 4. -->

| | |
|---|---|
| Feature | [`marketing`](../README.md) |
| Atualizado na versão | [v4](../v4.md) (primeiro registro do contexto) |
| Raiz | `src/main/java/br/com/nord_tool_backend/` (pacotes por camada) |

## Endpoints

Todos em `/api/v1/nord-tool`, com o acesso `MARKETING` (LEITURA para ler, ESCRITA para mudar), exceto a rota pública.

| Método | Rota | Acesso | O que faz |
|---|---|---|---|
| `GET` | `/marketing/redes` | LEITURA | Redes configuradas e contas conectadas |
| `GET` | `/marketing/conexao` | LEITURA | Endereço do login oficial da rede |
| `POST` / `DELETE` | `/marketing/contas`, `/marketing/contas/{id}` | ESCRITA | Conecta e desconecta uma conta |
| `POST` / `PUT` | `/marketing/midias`, `/marketing/midias/{id}/partes/{indice}` | ESCRITA | Envio do vídeo em partes de 8 MB |
| `POST` / `GET` | `/marketing/publicacoes` | ESCRITA / LEITURA | Publica e lista as publicações |
| `GET` / `POST` / `DELETE` | `/marketing/publicacoes/fila-privada…` | LEITURA / ESCRITA | Fila privada do TikTok (piloto v2, desligado por padrão) |
| `GET` | `/marketing/painel` | LEITURA | Seguidores, views e posts recentes |
| `GET` | `/publico/marketing/midia/{codigo}` | pública | Vídeo para o Instagram buscar (RN-08) |
| `GET` / `POST` | `/marketing/renderizacoes…` | LEITURA / ESCRITA | Render em segundo plano (piloto v2, só com `nord.marketing.render.habilitado`) |
| `GET` | `/marketing/ia` | LEITURA | Estúdio IA: se está ligado e os modelos com a licença (v4) |
| `GET` / `POST` | `/marketing/ia/geracoes` | LEITURA / ESCRITA | Lista e cria gerações no ComfyUI (v4) |
| `GET` | `/marketing/ia/geracoes/{id}/arquivos/{indice}` | LEITURA | Baixa o arquivo gerado (v4) |

## Classes

- **Controllers:** `controller/read/MarketingReadController.java`, `controller/write/MarketingWriteController.java`, `controller/write/MarketingRenderController.java` e `controller/write/MarketingIaController.java` (v4).
- **Services:** `service/impl/MarketingServiceImpl.java` (contas, envio, publicação e painel), `MarketingRenderServiceImpl.java` (render da v2) e `MarketingIaServiceImpl.java` (Estúdio IA: monta o workflow, limita a fila e acompanha o resultado; RN-11 a RN-14).
- **Integrações:** `service/marketing/` tem os provedores das redes (`YoutubeProvider`, `InstagramProvider`, `TiktokProvider` sobre `ProviderHttp`), o `MarketingCofre` e, na v4, `ReceitaIa` (catálogo e licenças), `ComfyCliente` e `ComfyClienteHttp`.
- **Recursos:** `resources/query/marketing.properties` (consultas) e `resources/marketing/open-higgsfield/` (workflows do ComfyUI, origem e licenças).
- **Repository:** `repository/MarketingRepository.java` e `repository/impl/`.

## Testes

- `service/impl/MarketingServiceImplTest.java`, `MarketingRenderServiceImplTest.java` e `MarketingIaServiceImplTest.java` (v4: montagem do workflow de cada receita, bloqueio do modelo não comercial, limites da fila, estados, prazo, retenção e dono).

## Cuidados

- O endereço e a chave do ComfyUI e as chaves das redes vêm só do ambiente e nunca vão para a resposta nem para o log.
- O ComfyUI pode demorar minutos: o backend só põe na fila e consulta o histórico quando a tela pede.
