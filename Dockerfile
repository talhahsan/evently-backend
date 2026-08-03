FROM node:20-alpine AS base

WORKDIR /usr/src/app

COPY package*.json ./

FROM base AS development

ENV NODE_ENV=development

RUN npm ci

COPY . .

RUN npm run prisma:generate

EXPOSE 8000

CMD ["sh", "/usr/src/app/docker-scripts/start-api.sh"]

FROM development AS build

RUN npm run build && npm prune --omit=dev

FROM node:20-alpine AS production

WORKDIR /usr/src/app

ENV NODE_ENV=production

COPY --from=build /usr/src/app/package*.json ./
COPY --from=build /usr/src/app/node_modules ./node_modules
COPY --from=build /usr/src/app/prisma ./prisma
COPY --from=build /usr/src/app/resources ./resources
COPY --from=build /usr/src/app/dist ./dist

EXPOSE 8000

CMD ["node", "dist/src/server.js"]
