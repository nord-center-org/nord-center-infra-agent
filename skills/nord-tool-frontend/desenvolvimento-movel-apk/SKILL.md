---
name: desenvolvimento-movel-apk
description: "Projeta, implementa, testa e prepara apps Android para entrega: APK/AAB, PWA, Capacitor/WebView, nativo, UI adaptativa, permissões, offline, assinatura, atualização e distribuição. Use para ajustes em celular/tablet ou para diagnósticos e releases Android."
metadata:
  version: "1.0.0"
---

# Desenvolvimento móvel e APK

Entregue o que realmente roda no telefone e no tablet, sem converter uma referência de navegador em prova de APK. Preserve canais, identidade e permissões existentes conforme as regras do repositório.

## Escolha a referência certa

- [Arquitetura e ambiente](references/arquitetura.md): PWA, WebView/Capacitor, nativo, operação e ferramentas.
- [Interação e dados](references/experiencia.md): toque, teclado, insets, adaptação, navegação, mídia e offline.
- [Build, assinatura e distribuição](references/release.md): APK, AAB, chaves, instalação, Play e atualização.
- [Segurança e privacidade](references/seguranca.md): WebView, arquivos, sessões e build de produção.
- [Exemplo e gates](references/piloto.md): roteiro verificável de ponta a ponta e cenário sintético.

## Fluxo padrão

1. **Inventariar.** Defina a pessoa, aparelhos/sistemas, tarefas e canal de distribuição. Identifique o projeto Android real, módulos, scripts, versões fixadas, applicationId, flavor, versão instalada, origem da interface, configuração de endpoints e recursos dependentes do SO. Não recrie a pasta Android nem migre stack por reflexo.
2. **Escolher o menor caminho.** Comece pela opção existente e documente o que pede ponte nativa, offline ou publicação. Modele separadamente sessão, ciclo de vida, navegação, permissões e dados. Trate celular e tablet pelo espaço disponível, não pelo modelo.
3. **Implementar e conferir.** Teste web/nativo separadamente quando houver ponte. Repetir em APK com servidor de teste, fluxo completo, orientação e retorno, permissões concedidas/negadas, teclado/IME e rede variável. Uma correção não está testada no Android só porque funcionou no DevTools.
4. **Preparar artefato certo.** Gere debug para iteração ou release corretamente assinado para distribuição autorizada. Para Play, verifique política e trilha atuais; para entrega do APK, confirme identidade, assinatura, versão, origem e instruções de atualização. Um artefato gerado não equivale a enviado ou aprovado.
5. **Relatar.** Indique commit, variante, build e hash, dispositivo/API/WebView, instalação nova ou atualização, testes aprovados/falhos/não medidos. Não inclua chaves, credenciais, dados reais ou logs sensíveis.

## Limites

- Não abra firewall, exposição de serviço, release público, Play Console ou sign-in por conta própria fora do pedido. Preview em rede local não é configuração de produção.
- Não contorne verificações de TLS, assinaturas, autorizações ou origem da ponte. Não modifique alcance de permissões só para facilitar um teste.
- Antes de alterar um produto, leia suas regras de versionamento e entrega; uma skill/documentação por si só não exige recompilar ou distribuir o app.
