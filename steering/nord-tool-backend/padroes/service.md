# Service e ServiceImpl

As regras de nome e de pacote estão em `coding-standards.md` ("Serviços"). Este arquivo trata do corpo.

## Regras

- `<Nome>Service` é a interface em `service/`, com Javadoc curto no método que tem regra não óbvia (idempotência, versão, efeito colateral).
- `<Nome>ServiceImpl` em `service/impl/`, `@Service`, injeção por construtor. É a única camada com regra de negócio e a única com teste unitário (`*ServiceImplTest`, cobertura mínima de 90%).
- Todo método público começa pela autorização: `autorizacao.exigir(Modulo.X, Acao.LEITURA | Acao.ESCRITA)`.
- Transação no método público: `@Transactional(readOnly = true)` em leitura e `@Transactional(rollbackFor = Exception.class)` em escrita. Leitura chamada por rota `GET` sem `readOnly`, ou que grave, reprova na `CqrsGuardTest`. Leitura que não toca o banco (sala em memória, chamada a API externa) fica sem transação, para não segurar uma conexão.
- Busca obrigatória por helper privado que lança 404: `repository.buscar(id).orElseThrow(() -> new NaoEncontradoException("Lançamento não encontrado"))`.
- Versão otimista: o Form traz `nrVersao`; update que afeta 0 linha vira `ConflitoException` (409).
- Erros saem como exceções de `exception/` com mensagem para a pessoa usuária ([exception.md](exception.md)).
- Devolve DTO, convertido com `<Nome>Dto.de(...)` ([mapper.md](mapper.md)).
- Tempo vem de um `Clock` injetado quando a regra depende da data, para o teste controlar.

## Exemplo

`service/impl/CaixinhaServiceImpl.java`:

```java
@Override
@Transactional(rollbackFor = Exception.class)
public CaixinhaLancamentoDto alterar(Long id, CaixinhaLancamentoForm form) {
    autorizacao.exigir(Modulo.CAIXINHA, Acao.ESCRITA);
    int versao = versaoObrigatoria(form.getNrVersao());
    CaixinhaLancamento atual = lancamento(id);
    validarResponsavel(form.getIdResponsavel(), atual.getIdResponsavel());
    CaixinhaLancamento novo = converter(form);
    novo.setId(id);
    if (repository.alterarLancamento(novo, versao) == 0) throw conflito();
    return CaixinhaLancamentoDto.de(lancamento(id));
}
```

## Não faça

- Classe concreta com sufixo `Service`, ou controller dependendo da `*ServiceImpl`.
- `catch (Exception e)` que engole o erro ou devolve `null`.
- Logar dado pessoal, token ou corpo de requisição.
- Chamar `LocalDate.now()` direto em regra testável.
