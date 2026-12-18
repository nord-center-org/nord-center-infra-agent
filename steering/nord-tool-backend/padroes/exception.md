# Exceção

## Regras

- Erros de API são subclasses de `NordException` em `exception/`. Cada uma fixa o status (`NordHttpEnum`) e um `CD_ERRO` público:

| Exceção | Status | Quando |
|---|---|---|
| `EntradaInvalidaException` | 400 | entrada mal formada ou validação manual |
| `NaoAutenticadoException` | 401 | sem sessão válida |
| `AcessoNegadoException` | 403 | sem permissão no módulo ou no registro |
| `NaoEncontradoException` | 404 | registro inexistente (ou de outro dono) |
| `ConflitoException` | 409 | versão otimista divergente |
| `ArquivoMuitoGrandeException` | 413 | upload acima do limite |
| `NegocioException` | 422 | regra de negócio violada por entrada bem formada |
| `LimiteRequisicoesException` | 429 | limite de tentativas |
| `FalhaInternaException` | 500 | falha de infraestrutura; mensagem pública sempre genérica |

- Lance a exceção existente que corresponde ao caso, com mensagem em português para a pessoa usuária: "Lançamento não encontrado". Um `cdErro` específico (construtor `(cdErro, mensagem)`) só quando a tela trata aquele caso de forma diferente.
- Erro de infraestrutura (I/O, integração externa) vira `FalhaInternaException` com a causa: o `GlobalExceptionHandler` loga a causa e responde a mensagem genérica.
- Nova exceção só para um status que ainda não tem classe; ela segue o mesmo formato (`CD_ERRO` e os quatro construtores) e é tratada pelo handler de `NordException` sem código novo.

## Exemplo

`exception/ConflitoException.java`:

```java
/** 409: conflito de versão otimista (o frontend recarrega os dados). */
public class ConflitoException extends NordException {
    public static final String CD_ERRO = "CONFLITO_VERSAO";

    public ConflitoException(String mensagem) {
        super(NordHttpEnum.HTTP_409, CD_ERRO, mensagem, null);
    }
}
```

## Não faça

- `RuntimeException`, `IllegalArgumentException` ou `ResponseStatusException` como erro de API.
- Mensagem com stack, SQL, nome de classe ou dado interno.
- 403 para registro de outro dono quando isso revelaria que ele existe; use 404.
- `@ExceptionHandler` em controller; o tratamento é só o `GlobalExceptionHandler`.
