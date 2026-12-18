# Util

## Regras

- Arquivo `src/react-app/utils/<recurso>.ts` com funções **puras**: sem React, sem DOM e sem chamada à API. Comece com um comentário dizendo isso (`/** Regras puras da Caixinha (sem dependências de React, testáveis em node). */`).
- É aqui que ficam cálculo, filtro, ordenação, formatação, validação de arquivo e normalização de resposta, para a página e os componentes só chamarem.
- Toda regra nova tem teste em `utils/<recurso>.test.ts`, com `node:test` e `node:assert/strict`, importando o `.ts` com extensão. Registre o arquivo de teste em `scripts/testar-suite.txt`, senão o `npm test` não o roda.
- Constantes da regra (limite de tamanho, rótulos) são exportadas daqui com nome em maiúsculas (`PDF_MAX_BYTES`, `ROTULO_SITUACAO`).
- Data "de hoje" usa o fuso de São Paulo (como `hojeSaoPaulo`), nunca o do navegador sem conversão.
- Antes de criar, procure a função em `utils/`; formatação de moeda e data já existe (`formatarMoeda`, `dataBrParaIso`).

## Exemplo

`utils/caixinha.test.ts`:

```ts
import test from 'node:test';
import assert from 'node:assert/strict';
import { totaisCaixinha } from './caixinha.ts';

test('totais somam em centavos (0,1 + 0,2 não vira 0,30000000000000004)', () => {
  const t = totaisCaixinha([item('01/10/2026', 'A', 'x', 0.1, false, false), item('01/10/2026', 'A', 'y', 0.2, false, false)]);
  assert.equal(t.total, 0.3);
});
```

## Não faça

- Função com efeito colateral (gravar `localStorage`, abrir download) misturada às puras; isso vai num arquivo próprio, como `caixinhaModeloLocal.ts`.
- Teste sem registro em `testar-suite.txt`.
- Duplicar uma função que já existe em outro util.
