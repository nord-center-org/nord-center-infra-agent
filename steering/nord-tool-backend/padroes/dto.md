# DTO

## Regras

- Classe `<Nome>Dto` em `dto/`, com `@Data @AllArgsConstructor @NoArgsConstructor`. É o corpo de **saída**: só os campos que a tela usa.
- A conversão a partir do domínio é uma fábrica estática `public static <Nome>Dto de(<Domínio> d)` no próprio DTO (veja [mapper.md](mapper.md)). Trate nulos ali (`Boolean.TRUE.equals(...)`, contagem nula vira 0) para a tela nunca receber `null` onde espera valor.
- Datas exibidas na tela usam `@JsonFormat(shape = STRING, pattern = "dd/MM/yyyy", locale = "pt_BR")`. Data que a tela devolve ao backend fica ISO.
- Campo que o cliente precisa reenviar (como `nrVersao`) vai no DTO com comentário dizendo para quê.
- Listagem com dados auxiliares é um DTO agregador (ex.: `CaixinhaListaDto` com lançamentos e responsáveis), não um `Map`.

## Exemplo

`dto/CaixinhaLancamentoDto.java`:

```java
@Data @AllArgsConstructor @NoArgsConstructor
public class CaixinhaLancamentoDto {
    private Long idLancamento;
    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "dd/MM/yyyy", locale = "pt_BR")
    private LocalDate dtLancamento;
    private BigDecimal vlValor;
    private boolean inPago;
    /** Revisão para controle de concorrência: devolver na edição/marcação/exclusão. */
    private Integer nrVersao;

    public static CaixinhaLancamentoDto de(CaixinhaLancamento l) { ... }
}
```

## Não faça

- Expor campo interno: hash, token, `id_usuario_dono`, `cd_requisicao`, caminho de arquivo.
- Lógica de negócio no DTO além da conversão.
- Reaproveitar um DTO de outro recurso só porque os campos coincidem hoje.
