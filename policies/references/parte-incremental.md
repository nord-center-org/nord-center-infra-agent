# Parte incremental: dividir uma entrega em partes de até 500 linhas

Procedimento das skills `parte-incremental` dos projetos (SPEC-01 E03 e E09). As regras estão em [features.md](../features.md), seção "Branch mãe e partes", e o nível de autonomia está em [autonomia.md](../autonomia.md).

## Quando usar

- Uma entrega no backend, no frontend ou no SQL passa de 500 linhas contadas: inseridas e removidas, menos lockfiles, gerados, testes, `DML/` e Markdown (`config/programacao-incremental.json`).
- Estime antes de começar. Uma estimativa perto do limite já conta como acima: é mais barato dividir no plano do que no fim.
- Mudança só mecânica (formatação, renomeação em massa, código gerado) não se divide. Vai num PR com o rótulo `mecanico` e a linha `Comando: <comando>`, sem alteração manual junto.

## Passos

1. **Branch mãe** a partir da `develop` atualizada, com o nome da entrega (`feature-<slug>`, `feature-<slug>-vN`, `fix-…` ou a branch da etapa da spec). Publique-a sem mudanças.
2. **Divida no plano.** Cada parte é revisável sozinha e deixa a mãe compilando e com os testes passando: primeiro o que outras partes usam (SQL, contrato, serviço), depois quem usa (controller, tela).
3. **Para cada parte:**
   1. Atualize a mãe com a `develop` (merge, nunca rebase de branch publicada).
   2. Crie `<mãe>-001`, `<mãe>-002`… a partir da mãe.
   3. Rode `scripts/verificar.sh origin/<mãe>`: os gates do CI e o limite contra a mãe.
   4. Abra o PR para a mãe com o título da entrega e `(parte N)` no fim, a seção "Decisões" e o Checklist de IA.
   5. Siga o nível de autonomia: no nível 0, uma pessoa mescla; no nível 1, o agente mescla a parte na mãe por squash.
4. **PR da mãe para `develop`:** lista as partes e roda o pipeline completo. Os squashes das partes não contam de novo no limite; só os commits feitos direto na mãe contam. Esse PR é sempre mesclado por uma pessoa enquanto o nível for menor que 2.

## Erros comuns

- Parte que só compila com a próxima: junte as duas ou reordene.
- Teste de uma parte entregue numa parte seguinte: o teste vai junto do código que ele cobre (testes não contam no limite).
- Commit direto na mãe para "ajustar": vira linha contada no PR da mãe. Faça uma parte.
