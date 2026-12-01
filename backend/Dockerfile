FROM node:22-slim

WORKDIR /opt/app

RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates && rm -rf /var/lib/apt/lists/*

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

ENV NODE_ENV=production
RUN NODE_OPTIONS="--max-old-space-size=1536" npm run build

EXPOSE 1337

CMD ["npm", "run", "start"]
