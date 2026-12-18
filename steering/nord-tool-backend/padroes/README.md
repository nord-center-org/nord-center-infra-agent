# Backend: padrões por tipo de classe

Um arquivo por tipo de classe. Leia o de cada tipo que a tarefa cria ou altera (pelo MCP: `get_project_document`). Os exemplos são da Caixinha (`/api/v1/nord-tool/caixinha`), que tem todas as camadas.

| Tipo | Arquivo | Pacote |
|---|---|---|
| Controller (leitura e escrita) e resposta | [controller.md](controller.md) | `controller/read`, `controller/write`, `controller/response` |
| Form (entrada HTTP) | [form.md](form.md) | `form` |
| DTO (saída HTTP) | [dto.md](dto.md) | `dto` |
| Domínio e filtros | [domain.md](domain.md) | `domain` |
| Repository e query `.properties` | [repository.md](repository.md) | `repository`, `repository/impl`, `resources/query` |
| Service e ServiceImpl | [service.md](service.md) | `service`, `service/impl` |
| Exceção | [exception.md](exception.md) | `exception`, `handler` |
| Conversão entre camadas | [mapper.md](mapper.md) | `dto`, `service/impl` |

Ao revisar estas regras, confira o código atual: a SPEC-09 muda os pacotes e estes arquivos mudam junto.
