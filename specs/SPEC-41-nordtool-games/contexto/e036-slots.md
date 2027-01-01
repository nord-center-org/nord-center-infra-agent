# E036 — Salvar e retomar

Reserva existente Bento; recupera a alteração ecfd199058e0df4319f3261c3c6cecf355d66ade (aviso offline) e reforça a fronteira de sessão do PainelSlots sem mudar o formato do save nem o armazenamento. A base de PainelSlots.tsx a24cde5 é idêntica à Develop e ao pin integral #556. Escopo exclusivamente local por conta/jogo neste navegador; não promete sincronização na nuvem.

## Revisão e prova de 31/12 21h25 BRT

Painel com chave de conta, jogo, configuração e bloqueio, isolando lista e confirmação; trava síncrona evita disparo duplo; useLayoutEffect invalida a sessão ao fechar/trocar identidade, e resultado tardio não chama restaurar no motor novo. O carregamento também recusa registro alterado desde a seleção. Nenhuma alteração nos saves reais.

Teste em Chromium isolado com o **motor Bombardeio real**, dois avatares QA fictícios, PainelSlots real e IndexedDB descartável, sem API/contas reais: snapshot exato salvo; fechar/reabrir e restaurar, recarregar página e restaurar, offline salvar e recuperar, contas QA separadas, checksum corrompido recusado sem mudar o motor, leitura de IndexedDB atrasada 1,3s e troca de conta recusa restauração antiga, novo slot da conta 2 restaura só seu snapshot. Zero pageerror. Motor em semente local, entrada simulada, sem afirmar dispositivo físico. Cinco testes focais de chave/serialização, corrupção e restauração passaram. ESLint do componente verde. CI, revisão e CD concluídos: FE #581 head e4b1e4f, Pipeline 53062401173, Documentação 53062401155, Limite 53062401139 e Codex verdes. Squash e2651d87378ee19f89fb6e1d4c86eeae144c697a; Pipeline push 53063213272 completo verde e CD Railway.

Aceite E036: pausar, sair, voltar e recarregar sem perder; proteção local e aviso offline. Nenhuma DDL, conta, custo ou dados de usuário. Pin #556 não alterado. Critério local aprovado e publicação confirmada; conclusão formal pelo painel, sem alegar nuvem.
