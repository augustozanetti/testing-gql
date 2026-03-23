FROM node:20-alpine

WORKDIR /app

COPY package*.json ./

COPY . .

EXPOSE 4000

# Starts the API (server starts on import) - tests can be run with `docker run ... npm test`
CMD ["npx", "tsx", "index.ts"]

