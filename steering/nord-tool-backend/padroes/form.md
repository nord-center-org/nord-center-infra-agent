# Form

## Regras

- Classe `<Nome>Form` em `form/`, com `@Data` do Lombok e campos privados. Representa o corpo de **entrada** de um `POST` ou `PUT`; nunca sai na resposta.
- Valide com `javax.validation` (`@NotNull`, `@NotBlank`, `@Size`, `@DecimalMin`, `@Digits`…) e escreva a `message` em português, como a pessoa vai ler: "Informe o valor". O `GlobalExceptionHandler` devolve a primeira mensagem como 400.
- Campos seguem o prefixo de tipo do banco (`dt`, `nm`, `tx`, `vl`, `in`, `nr`, `id`, `cd`), com o mesmo nome que o DTO e o domínio usam.
- Datas chegam como `LocalDate` (`yyyy-MM-dd`); valores monetários como `BigDecimal`.
- Regra que depende do banco ou de outro campo (o responsável existe, a versão confere) fica no `*ServiceImpl`, não em anotação.
- Comente com `/** */` o campo cujo uso não é óbvio, como chave de idempotência e versão otimista.

## Exemplo

`form/CaixinhaLancamentoForm.java`:

```java
@Data
public class CaixinhaLancamentoForm {
    /** UUID gerado pelo cliente ao abrir "Novo": reenviar o mesmo UUID não duplica o lançamento. Obrigatório na criação. */
    private String cdRequisicao;

    @NotNull(message = "Informe o valor")
    @DecimalMin(value = "0.01", message = "O valor deve ser maior que zero")
    @Digits(integer = 10, fraction = 2, message = "Valor inválido (até 10 inteiros e 2 decimais)")
    private BigDecimal vlValor;

    /** Versão que o cliente viu; obrigatória na edição (divergência → 409). */
    private Integer nrVersao;
}
```

## Não faça

- Aceitar `id` do dono, perfil ou permissão no Form; isso vem da autenticação.
- Usar a entidade de `domain` como `@RequestBody`.
- Mensagem de validação em inglês ou genérica ("must not be null").
