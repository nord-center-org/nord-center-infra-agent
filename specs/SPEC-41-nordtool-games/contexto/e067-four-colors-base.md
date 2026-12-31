# E067 — Four Colors: base, regras congeladas e direção de arte

Base verificada: frontend Develop 73c8d93023fd3e17d6553ad85a02884641c6c6c0 (após Natal #494; regras Four Colors já presentes em #376 e visual/nome original em #407). Reserva integrada em infra #488. Esta unidade é diagnóstico, não modernização visual ou mudança de regras.

## Regras e modos preservados

- ID cartas, nome **Four Colors**; mesa de 2 a 8 pessoas, solo contra um bot necessário. Modos Clássico, Caótico e Rápido; mesas Feltro verde, Neon e Madeira.
- Baralho de 108; sete cartas no Clássico/Caótico, cinco no Rápido (8 segundos por turno), primeira carta numérica. Cor, número ou símbolo compatível; +4 só quando não há carta da cor. Comprar e jogar a comprada quando legal.
- Espelhinho: descartar números iguais em lote, cores variadas, primeira carta deve casar com a mesa. Exigir turno e mão válidos; lote inválido não consome carta. No Caótico, 0 e 7 individuais (giro/troca de mão), empilhamento +2/+4; Pular, Inverter, coringa e aviso ÚLTIMA conforme motor.
- Não encerrar ao primeiro que zera: classificar os demais, ignorar quem já saiu em efeitos e turnos; emitir fim uma vez e manter pontuação para Copa. Bot respeita pausa da animação; teclado, toque e controle mantidos, distribuição carta a carta alternando assentos.
- Mão local e versos uniformes dos rivais, sem regenerar ou alterar saves nesta unidade. Manter regras mesmo após melhoria artística.

## Prova da base

- 32/32 testes focais no head Develop exato: cartas (23), animação (2), Copa (7). Cobrem lote de números iguais, lote inválido, turno, mãos de eliminados, escolha de cor, distribuição alternada para até oito assentos e classificação/Copa sem regressão.
- Motor real Chromium, semente QA93, Feltro, quatro vagas: três modos × desktop 1100×750 e celular simulado 390×844; 6/6 cenários, 24 quadros distintos no tempo (4 por caso), 7/7/5 cartas na mão, projeção inicial dos rivais oculta, canvas preenche viewport, abertura só libera após distribuição, zero pageerror. Sem teste físico nem fps/ranking/reconexão real.
- Capturas conferidas: abre com embaralhamento, cartas voando, revelação e mesa final. Referências locais do ensaio identificadas abaixo por SHA-256 da data URL canvas (sem foto de usuário):
  - Clássico 390×844 final: 79dc5bf7c1bac1aae9e9b23d3e0bafe730bcabd1c7c5787038753a188b09d9e8.
  - Clássico 1100×750 final: 015f1368b7a313e7220a299386ec27c9425b445f2dbe88ca2425f6de8d3fc9d3.
  - Rápido 390×844 final: b52183bad207db7aee37b2b312805e7e5d2ea186c05c846d109907547e796ac0.

## Diagnóstico visual e lacunas

- Fundo atual feltro plano com pontilhado, sem luz de pendente convincente. Muito espaço vazio em retrato; no desktop superior avatar fica na borda do canvas e texto próximo do aviso. Rever margens e composição sem ocultar a mão (E068–E070).
- Números/versos e símbolos especiais já legíveis, porém quatro cores de número ainda dependem sobretudo da cor: adicionar formas/padrões próprios para acessibilidade; manter marca 4C autoral, aumentar contraste e manter mão de 15 cartas legível (E069/E073).
- Melhorar luz/sombra, textura feltro, acabamento das cartas, expressões e transições da mesa; preservar o tempo de distribuir e relação entre evento e animação (E068–E071).
- Privacidade inicial projetada; base ainda tem risco de estado de sorteio/Quadro final e autoridade nativa trust-host. E043 preparou correção parcial não publicada; E072 exige turno rejeitado no servidor e recuperação da mão por reconexão. Não considerar esses aceites concluídos.
- E073/E074: referência visual física, 8 vagas, mãos privadas e aprovação Nicolas. Não confundir validação automatizada com prova dos aparelhos.

**Direção:** mesa de jogo premium acolhedora, feltro com relevo sutil, iluminação de pendente quente com sombras suaves, cartas próprias 4C com acabamento acetinado/expressão, gestos de embaralhar/deal com antecipação e recuperação. Priorizar legibilidade e desempenho, não copiar marcas, símbolos ou arte de terceiros. Sem alterar gameplay.
