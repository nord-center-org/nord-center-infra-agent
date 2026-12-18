# Controller

## Regras

- Um par por recurso: `<Nome>ReadController` em `controller/read` (só `GET`) e `<Nome>WriteController` em `controller/write` (`POST`, `PUT`, `DELETE`). Os dois usam o mesmo `@RequestMapping("/api/v1/nord-tool/<recurso>")` e o mesmo `@Tag`.
- `@RestController` e `@RequiredArgsConstructor`, com um único campo `private final <Nome>Service service` (a interface, nunca a `*ServiceImpl`).
- O controller só traduz HTTP: lê parâmetros, chama **um** método do service e embrulha o retorno. Nada de regra de negócio, autorização, acesso a repository ou `try/catch`; os erros sobem como `NordException` e o `GlobalExceptionHandler` responde.
- Corpo de escrita é um Form com `@Valid @RequestBody`. Parâmetros de consulta opcionais viram um objeto de filtro do pacote `domain`, montado no controller.
- A resposta é sempre `ResponseEntity<ApiResponseBody<T>>`, montada pelos métodos `ok`, `created` e `noContent` de uma interface de `controller/response` que o controller implementa. Use `BaseResponse`; crie `<Nome>Response` só quando o recurso precisa de cabeçalho próprio (a Caixinha usa `Cache-Control: no-store` por ser dado financeiro).
- Arquivo binário sai como `ResponseEntity<byte[]>` por `ArquivoResponse`.
- Todo endpoint tem `@Operation(summary = ...)` dizendo o que faz e os códigos de erro relevantes (ex.: "nrVersao divergente → 409").
- Rota pública nova entra na allowlist de `RotasProtegidasGuardTest` no mesmo PR (`steering/nord-tool-backend/testing.md`).

## Exemplo

`controller/write/CaixinhaWriteController.java`:

```java
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/nord-tool/caixinha")
@Tag(name = "Caixinha", description = "Controle de despesas, responsáveis e comprovantes em PDF")
public class CaixinhaWriteController implements CaixinhaResponse {

    private final CaixinhaService service;

    @Operation(summary = "Edita um lançamento; exige nrVersao (divergente → 409)")
    @PutMapping("/lancamentos/{id}")
    public ResponseEntity<ApiResponseBody<CaixinhaLancamentoDto>> alterar(@PathVariable Long id, @Valid @RequestBody CaixinhaLancamentoForm form) {
        return ok(service.alterar(id, form));
    }
}
```

## Não faça

- `GET` no WriteController ou escrita no ReadController.
- Devolver entidade de `domain` ou `Map` como corpo; devolva DTO.
- Chamar dois services ou montar o DTO no controller.
- Ler o usuário logado no controller para decidir permissão; a autorização fica no `*ServiceImpl`.
