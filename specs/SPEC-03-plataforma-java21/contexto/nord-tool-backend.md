# SPEC-03 — Contexto: nord-tool-backend

Conferido em `origin/develop` em 2026-12-18.

## Hoje

- **Versões:** Java 11 e Spring Boot 2.7.18 (`pom.xml`); springdoc-openapi-ui 1.8.0; jjwt 0.11.5; anthropic-java 3.19.0 com overrides de Kotlin 1.9.25 e OkHttp 4.12.0; PMD com `targetJdk` 11; JaCoCo com 90% de linhas nos `*ServiceImpl`.
- **Jakarta:** cerca de 200 arquivos de `src/` importam `javax.validation`.
- **Segurança:** `security/SecurityConfig.java` já usa `SecurityFilterChain`; `security/JwtServiceImpl.java` usa `Jwts.parserBuilder()` e `signWith(..., SignatureAlgorithm.HS256)` com rotação por `kid`; guardas em `src/test/java/.../guard/`.
- **Rotas:** `application.yaml` usa `spring.mvc.pathmatch.matching-strategy: ant_path_matcher`.
- **Imagens:** `Dockerfile` com `maven:3.9.9-eclipse-temurin-11` e `eclipse-temurin:11-jre-jammy`, por digest.
- **CI:** `.github/workflows/pipeline-dev.yml` com `java-version: '11'`; OSV-Scanner com `continue-on-error` e só fora do PR.
- **Dependabot:** trava minor/major do Spring Boot e do jjwt e as imagens no Java 11.

## Muda nesta spec

| Etapa | Arquivos |
|---|---|
| E01 | `pom.xml`, `Dockerfile`, `.github/workflows/pipeline-dev.yml`, `.github/dependabot.yml`, `AGENTS.md` |
| E02 | `pom.xml`, `security/JwtServiceImpl.java`, `JwtServiceImplTest.java` |
| E03 | `pom.xml`, cerca de 200 arquivos (`javax` → `jakarta`), `application.yaml`, `SecurityConfig.java`, `JwtAuthenticationFilter.java`, `.github/dependabot.yml` |
| E04 | `pom.xml`, configuração do Jackson e ajustes do Boot 4 |
| E05 | `.github/workflows/pipeline-dev.yml`, `osv-scanner.toml`, `.trivyignore` |
