FROM node:22-alpine

RUN apk update && \
    apk add --no-cache ffmpeg

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

RUN npm run build

EXPOSE 4001

CMD ["node", "dist/app.js"]
