FROM node:22-bullseye AS development
WORKDIR /app

CMD ["yarn", "start:dev"]

FROM node:22-bullseye AS production

WORKDIR /production 

RUN npm install -g pino-pretty

COPY . /production

CMD ["node", "/production/dist/src/main.js"]

