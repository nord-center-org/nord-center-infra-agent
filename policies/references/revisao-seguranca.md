# Revisão de segurança: checklist genérico

Procedimento das skills `revisao-seguranca` dos projetos (SPEC-01 E09). Ele serve para revisar um PR antes de abrir ou de aprovar. O checklist é genérico de propósito: esta infra é pública, e detalhe de controle de segurança não é escrito aqui ([features.md](../features.md), "Segurança fora da documentação aberta").

Para cada item, responda **sim**, **não** ou **não se aplica**, e diga no PR o que conferiu. Um "não" bloqueia até ser corrigido ou aceito por escrito pelo dono.

## Segredos e dados

- Nenhum segredo, token, senha, chave ou URL com credencial no diff, nos testes, nos exemplos ou nos logs. O Gitleaks do `scripts/verificar.sh` passou.
- Nenhum dado pessoal real (nome, e-mail, CPF, telefone, foto) em fixture, seed, log ou print.
- Mensagens de erro e logs não mostram stack trace, SQL, caminho interno nem dado de outra conta.

## Entrada e acesso

- Toda entrada externa (corpo, parâmetro, cabeçalho, arquivo, mensagem de WebSocket) é validada no limite: tipo, tamanho e formato.
- SQL só com parâmetros nomeados; nada concatenado a partir de entrada.
- Rota nova exige autenticação, salvo justificativa no PR. Rota pública nova entra na allowlist da guarda e tem o motivo escrito.
- Dado de dono só volta para o dono ou para quem a regra permite. Uma consulta nova segue o mesmo filtro das vizinhas.
- Upload confere tipo e tamanho, e o arquivo não é servido com o tipo que o cliente mandou.

## Front e dependências

- Nenhum HTML vindo do usuário renderizado sem sanitizar. Nenhum segredo em variável `VITE_*` (ela vai para o navegador).
- Dependência nova: necessária, mantida, com licença compatível e sem vulnerabilidade alta conhecida. Lockfile atualizado no mesmo PR.

## Banco

- Operação destrutiva (DROP, DELETE sem filtro, troca de tipo) tem backup recente e passo de volta descrito.
- Nenhum `GRANT` amplo nem usuário novo com mais do que precisa.

## Quando parar

Se a mudança toca autenticação, sessão, 2FA, regras de permissão, limites de tentativa ou chaves, a revisão detalhada não é escrita na infra. Descreva no PR só o que o usuário vê e peça a revisão ao dono.
