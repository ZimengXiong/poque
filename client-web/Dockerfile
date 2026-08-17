FROM node:22-bookworm-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY index.html eslint.config.js tsconfig*.json vite.config.ts ./
COPY public ./public
COPY src ./src
RUN npm run build

FROM node:22-bookworm-slim
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY server.cjs ./
COPY --from=build /app/dist ./dist
RUN install -d -o 1000 -g 1000 /app/data
USER 1000:1000
EXPOSE 3000
CMD ["node", "server.cjs"]

