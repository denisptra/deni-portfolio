FROM node:22-slim

WORKDIR /opt/app

RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates && rm -rf /var/lib/apt/lists/*

COPY package.json package-lock.json ./
RUN npm ci --omit=dev --no-audit --no-fund && npm cache clean --force

COPY . .

ENV NODE_ENV=production
RUN mkdir -p /opt/app/public/uploads \
  && chown -R node:node /opt/app/public /opt/app/dist

USER node

EXPOSE 1337

CMD ["npm", "run", "start"]
