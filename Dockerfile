# Builds the site and serves it with nginx:
#   docker build -t portfolio . && docker run -p 8080:80 portfolio
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/out /usr/share/nginx/html
EXPOSE 80
