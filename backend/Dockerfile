FROM node:26.14.0-bookworm-slim AS node-runtime
RUN npm install --global npm@12.2.3

FROM node-runtime AS build
WORKDIR /app

COPY backend/package.json backend/package-lock.json ./
RUN npm ci
COPY backend/tsconfig.json ./
COPY backend/src/ ./src/
RUN npm run build && npm prune --omit=dev

FROM node-runtime
WORKDIR /app

ENV NODE_ENV=production
COPY --from=build /app/node_modules/ ./node_modules/
COPY --from=build /app/dist/ ./dist/
COPY --from=build /app/package.json ./package.json
USER node
EXPOSE 3000
CMD ["node", "dist/server.js"]
