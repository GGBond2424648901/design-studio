FROM public.ecr.aws/docker/library/node:24-bookworm-slim AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci --no-audit --no-fund
COPY src ./src
COPY public ./public
COPY data ./data
COPY server ./server
COPY tools ./tools
COPY skill ./skill
COPY index.html vite.config.js LICENSE ./
RUN test -f data/portable.json && node tools/preflight.mjs && npm run build && npm prune --omit=dev --no-audit --no-fund

FROM public.ecr.aws/docker/library/node:24-bookworm-slim
WORKDIR /app
COPY --from=build /app ./
RUN mkdir -p /state && chown node:node /state
ENV NODE_ENV=production STUDIO_IDENTITY_DB=/state/accounts.sqlite STUDIO_STATE_DB=/state/studio.sqlite
USER node
HEALTHCHECK --interval=30s --timeout=10s --start-period=12s CMD node -e "require('node:http').get({hostname:'127.0.0.1',port:4290,path:'/api/config',headers:{host:new URL(process.env.STUDIO_ORIGIN||'http://127.0.0.1:4290').host}},r=>process.exit(r.statusCode===200?0:1))"
CMD ["node","server/index.mjs"]
