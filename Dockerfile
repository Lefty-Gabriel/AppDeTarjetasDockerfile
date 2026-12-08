FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY index.html ./
COPY src ./src
ARG VITE_POKEAPI_BASE_URL
ENV VITE_POKEAPI_BASE_URL=${VITE_POKEAPI_BASE_URL}
RUN test -n "$VITE_POKEAPI_BASE_URL" && npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
