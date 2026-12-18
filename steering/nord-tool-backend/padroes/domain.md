# Domínio

## Regras

- Classe em `domain/` que espelha uma linha (ou um join) do banco, com `@Getter @Setter @NoArgsConstructor` e `extends GlobalDomain`, que dá o `Long id`.
- Os nomes dos campos são os aliases da query (`l.tx_insumo AS txInsumo`), porque o `BeanPropertyRowMapper` preenche por nome. Campo que vem de join ou subconsulta leva comentário (`/** Vem do join com caixinha_responsavel. */`).
- Tipos: `LocalDate` e `LocalDateTime` para data e hora, `BigDecimal` para dinheiro, `Boolean`/`Integer` (objetos) onde o banco aceita nulo.
- Objetos de filtro e de valor também moram em `domain/`, imutáveis: `@Getter @NoArgsConstructor @AllArgsConstructor`, sem setter (ex.: `CaixinhaFiltro`). Documente os valores aceitos.
- Teste: siga `steering/nord-tool-backend/testing.md`, que diz se domínio pode ter teste próprio e em que formato. Não crie teste fora do que ele permite.

## Exemplo

`domain/CaixinhaLancamento.java`:

```java
@Getter @Setter @NoArgsConstructor
public class CaixinhaLancamento extends GlobalDomain {
    private LocalDate dtLancamento;
    private Long idResponsavel;
    /** Vem do join com caixinha_responsavel. */
    private String nmResponsavel;
    private BigDecimal vlValor;
    private Integer nrVersao;
}
```

## Não faça

- Anotações de JPA (`@Entity`, `@Table`); a persistência é JDBC.
- Anotações de Jackson ou de validação no domínio; elas ficam no DTO e no Form.
- Domínio devolvido direto ao controller.
