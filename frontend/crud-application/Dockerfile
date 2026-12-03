FROM node:16-bullseye AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM node:16-bookworm-slim AS test
RUN apt-get update && apt-get install -y --no-install-recommends chromium \
    && rm -rf /var/lib/apt/lists/*
ENV CHROME_BIN=/usr/bin/chromium
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npx ng test --watch=false --karma-config=karma.ci.conf.js --include=src/app/ci

FROM deps AS build
COPY . .
RUN sed -i "s#http://localhost:8080/api/v1#/api/v1#" src/app/service/crud.service.ts \
    && npx ng build --configuration production

FROM nginx:1.27-alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/angular-mean-crud-tutorial /usr/share/nginx/html
EXPOSE 80
