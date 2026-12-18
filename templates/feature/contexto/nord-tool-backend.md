# <Nome da feature> — backend (nord-tool-backend)

<!-- Contexto da feature neste repositório: o retrato ATUAL, reescrito a cada versão que muda o backend. Regras em policies/features.md, seção 4. Permissões: só o NOME da permissão exigida, nunca a regra interna (seção "Segurança fora da documentação aberta"). -->

| | |
|---|---|
| Feature | [`<slug>`](../README.md) |
| Atualizado na versão | [vN](../vN.md) |
| Raiz | `src/main/java/br/com/nord_tool_backend/` (pacotes por camada) |

## Endpoints

| Método | Rota | Permissão exigida | Entrada | Saída | Erros |
|---|---|---|---|---|---|
| `GET` | `/api/<recurso>` | `<NOME_DA_PERMISSAO>` | <query params> | `<Recurso>Dto[]` | <códigos e quando> |
| `POST` | `/api/<recurso>` | `<NOME_DA_PERMISSAO>` | `<Recurso>Form` | `<Recurso>Dto` | `400` <quando> |

A collection da feature (`../collections/<slug>.postman_collection.json`) tem uma requisição para cada linha desta tabela.

## Classes

Caminhos a partir da raiz; os padrões de cada camada estão em `steering/nord-tool-backend/padroes/`.

- **Controller:** `controller/<Recurso>Controller.java`: <o que expõe>.
- **Service:** `service/<Recurso>Service.java` e `service/impl/<Recurso>ServiceImpl.java`: <regras de negócio aplicadas, com os IDs RN da ficha>.
- **Repository:** `repository/<Recurso>Repository.java`: <consultas próprias, com o motivo de cada uma>.
- **Domain, form e DTO:** `domain/<Recurso>.java`, `form/<Recurso>Form.java`, `dto/<Recurso>Dto.java`.

## Consultas relevantes

- `<nomeDoMetodo>`: <o que busca, filtros e ordenação; índice do banco que usa>.

## Testes

- `service/impl/<Recurso>ServiceImplTest.java`: <o que cobre>. Exceções da política de testes (guard, domain, `repository/*IT`, benchmark) só quando a feature tiver.

## Cuidados

<Transações, concorrência, integrações externas, compatibilidade com o front e com o app Android.>
