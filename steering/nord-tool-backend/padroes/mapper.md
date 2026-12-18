# Conversão entre camadas

O projeto não tem classes `*Mapper` nem MapStruct, e continua assim: a SPEC-01 E10 adiou o MapStruct para a SPEC-09 (ADR-017). Não adicione a dependência nem crie `*Mapper`.

## Regras

- **Domínio → DTO:** fábrica estática `de(...)` no próprio DTO. Listas com `stream().map(<Nome>Dto::de)`.
- **Form → domínio:** método `static <Domínio> converter(<Form> form)` no `*ServiceImpl` que usa, sem visibilidade pública (o teste do pacote alcança). Normalize ali (`trim`, booleano nulo vira `false`).
- **Linha do banco → domínio:** `BeanPropertyRowMapper` pelos aliases da query ([repository.md](repository.md)). Prefira-o; `RowMapper` manual, que o código antigo ainda usa, só quando o alias não resolve (tipo especial, coluna calculada).
- Campos que não vêm do Form (id, dono, versão, datas de auditoria) são preenchidos no service, nunca copiados do cliente.

## Exemplo

`service/impl/CaixinhaServiceImpl.java`:

```java
static CaixinhaLancamento converter(CaixinhaLancamentoForm form) {
    CaixinhaLancamento l = new CaixinhaLancamento();
    l.setDtLancamento(form.getDtLancamento());
    l.setIdResponsavel(form.getIdResponsavel());
    l.setTxInsumo(form.getTxInsumo().trim());
    l.setInPago(Boolean.TRUE.equals(form.getInPago()));
    return l;
}
```

## Não faça

- Copiar propriedades por reflexão (`BeanUtils.copyProperties`): quebra calado quando um campo muda de nome.
- Conversão no controller ou no repository.
- Uma classe utilitária genérica de conversão para vários recursos.
