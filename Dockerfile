# Multi-stage build:
#   stage 1 (Node) installs dependencies and runs `npm run build` -> static files in dist/
#   stage 2 (Nginx) serves those static files and proxies /api to the backend.
#
#   docker build -t gymlog-web .
#   docker run -p 3000:80 -e API_UPSTREAM=http://host.docker.internal:8080 gymlog-web

# ---------- stage 1: build ----------
FROM node:24-alpine AS build
WORKDIR /app

# Copy only the dependency manifests first, so `npm ci` is cached until they change.
COPY package.json package-lock.json ./
RUN npm ci

COPY . .
# VITE_API_URL is baked in at BUILD time. Empty = call /api on the same origin (Nginx proxies it).
ARG VITE_API_URL=
ENV VITE_API_URL=$VITE_API_URL
RUN npm run build

# ---------- stage 2: serve ----------
FROM nginx:1.29-alpine
# Files in /etc/nginx/templates/*.template get their ${VARIABLES} substituted at container start.
COPY docker/nginx.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /app/dist /usr/share/nginx/html

# Where Nginx forwards /api requests. Override with -e API_UPSTREAM=...
ENV API_UPSTREAM=http://host.docker.internal:8080
EXPOSE 80
