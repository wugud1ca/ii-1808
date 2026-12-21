# Express Today (ii-1808) — Vite React SPA + Express API (leads -> Telegram)
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json ./
RUN npm install --no-audit --no-fund
COPY . .
RUN npm run build
RUN mv dist/server.cjs dist/server.cjs.map ./

FROM node:22-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production
COPY package.json ./
RUN npm install --omit=dev --no-audit --no-fund
# The offline Node base may contain an earlier release. COPY merges directories.
RUN rm -rf /app/dist
COPY --from=build /app/dist ./dist
COPY --from=build /app/server.cjs ./
EXPOSE 3000
CMD ["node", "server.cjs"]
