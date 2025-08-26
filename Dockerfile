FROM node:18-slim

WORKDIR /api

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 3000

CMD ["npx", "tsx", "src/server.ts"]