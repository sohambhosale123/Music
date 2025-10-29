FROM node:20-alpine AS base
WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci || npm i --no-audit --no-fund

COPY src ./src

ENV PORT=4000
EXPOSE 4000
CMD ["node", "src/index.js"]
