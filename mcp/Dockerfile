# syntax=docker/dockerfile:1
# SPEC-02 E04: imagem do MCP remoto (Streamable HTTP). Contexto do build = raiz da infra, porque o MCP lê
# config/, policies/, projects/, steering/, skills/, features/, specs/ e templates/ em tempo de execução:
#   docker build -f mcp/Dockerfile -t nord-center-infra-mcp .
# No Railway: RAILWAY_DOCKERFILE_PATH=mcp/Dockerfile, com o diretório raiz do serviço na raiz do repositório.
FROM node:24-alpine AS build
WORKDIR /app/mcp
COPY mcp/package.json mcp/package-lock.json ./
RUN npm ci
COPY mcp/ ./
RUN npm run build && npm prune --omit=dev

FROM node:24-alpine
# MCP_REMOTO desliga as ferramentas git_*, que dependem de clones locais (SPEC-02 E04).
ENV NODE_ENV=production MCP_HOST=0.0.0.0 MCP_REMOTO=true
WORKDIR /app
COPY --chown=node:node . .
COPY --from=build --chown=node:node /app/mcp/node_modules mcp/node_modules
COPY --from=build --chown=node:node /app/mcp/dist mcp/dist
USER node
EXPOSE 3000
# Sem HEALTHCHECK na imagem: /healthz passa pelas mesmas travas de host e HTTPS do MCP, então quem sonda
# é a plataforma, com um host de MCP_ALLOWED_HOSTS e X-Forwarded-Proto: https (README, publicação remota).
CMD ["node", "mcp/dist/server/index.js", "--http"]
