FROM node:22-bookworm-slim
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY --chown=1000:1000 docs ./docs
RUN npm run docs:build
USER 1000:1000
EXPOSE 4173
CMD ["npm", "run", "docs:preview"]
