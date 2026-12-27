# Plano de resposta a incidente com dados pessoais

> **Versão 1 — 2026-12-19** (SPEC-20 E09). Vale depois da aprovação do Nicolas (passo 👤 da E09). Base: art. 48 da LGPD e o Regulamento de Comunicação de Incidente de Segurança (Resolução CD/ANPD nº 15/2024). Sem revisão jurídica ainda (SPEC-20, P1).

Incidente é qualquer evento que comprometa a confidencialidade, a integridade ou a disponibilidade de dados pessoais: um acesso indevido, um vazamento, uma perda ou uma exclusão por engano.

## Quem decide

| Papel | Pessoa | O que faz |
|---|---|---|
| **Responsável pela decisão** | Nicolas Gustavo (encarregado) | declara o incidente, avalia o risco, decide e assina a comunicação à ANPD e aos titulares |
| **Substituto** | Nicolas Correia | assume quando o responsável não responde em 4 horas |
| **Apoio técnico** | Helena e Bento (agentes) | levantam os fatos, contêm, preservam as evidências e redigem os rascunhos; não comunicam nada para fora |

Nenhum agente envia comunicação à ANPD, aos titulares ou ao público. Isso é sempre de uma pessoa.

## Como o incidente chega

- **Alertas da SPEC-06:** erro novo, erro em alta e backend fora do ar ([alertas](../observabilidade/alertas.md)).
- **Expurgo:** um resumo `PARCIAL` da retenção (SPEC-20 E08).
- **Backup:** a falha de uma cópia de segurança (SPEC-11).
- **Segredo exposto:** um alerta do Gitleaks ou da varredura de segredos do GitHub.
- **Aviso de fora:** um chamado no atendimento, a mensagem de quem usa o NordTool ou de um pesquisador.

Quem recebe o sinal avisa o responsável na hora, mesmo sem certeza.

## Passo a passo

1. **Registrar:** abra o registro do incidente em local privado (nunca neste repositório, que é público). Anote o que se sabe, a hora em que se soube e quem avisou. O prazo da ANPD conta a partir daí.
2. **Conter:** pare o vazamento sem apagar evidência. Por exemplo: revogar a credencial exposta, tirar a função do ar ou bloquear o acesso indevido.
3. **Preservar:** guarde os logs e os registros do período. O expurgo automático fica desligado (`NORD_RETENCAO_HABILITADA=false`) até o fim da apuração.
4. **Avaliar o risco** com as perguntas abaixo.
5. **Comunicar**, se o risco for relevante, dentro do prazo.
6. **Corrigir e fechar:** corrija a causa, anote no registro o que mudou e revise este plano se algo nele falhou.

## Avaliar o risco

O incidente precisa ser comunicado quando pode trazer **risco ou dano relevante** aos titulares. Ele é relevante quando afeta interesses e direitos fundamentais **e** tem pelo menos um destes critérios:
- envolve dado sensível: no NordTool, saúde e treino (grupo 12 do registro);
- envolve dados de crianças, adolescentes ou idosos (a SPEC-37 trata os games);
- envolve dados financeiros (grupo 10) ou de autenticação (grupo 1);
- envolve dados protegidos por sigilo;
- atinge um grande número de pessoas.

Na dúvida, o responsável decide pela comunicação.

## Comunicar

**Prazo:** 3 dias úteis a partir de quando se soube que o incidente afetou dados pessoais. Agentes de pequeno porte podem ter prazo diferente; isso fica para a revisão jurídica. Enquanto ela não sai, vale o prazo de 3 dias úteis.

**À ANPD:** pelo formulário de comunicação de incidente no site da ANPD, com:
- o que aconteceu e quando;
- quais dados e quantas pessoas;
- os riscos para os titulares;
- o que foi feito para conter e reduzir os danos;
- o motivo da demora, se houver.

Pode ser preliminar e ser completada depois.

**Aos titulares:** por e-mail (SPEC-38) e por aviso dentro do NordTool, em linguagem simples, com:
- o que aconteceu;
- quais dados foram afetados;
- os riscos;
- o que o NordTool fez;
- o que a pessoa pode fazer (por exemplo, trocar a senha);
- o contato do encarregado.

## Registro dos incidentes

Todo incidente fica registrado, inclusive os que não foram comunicados, com a avaliação e o motivo da decisão. O registro fica guardado por pelo menos 5 anos.

## Rascunhos

Os rascunhos ficam com o responsável, num local privado, e não neste repositório. Os agentes preparam o texto a partir da lista de conteúdo acima quando houver um incidente.
