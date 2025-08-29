FROM node:22.14.0-alpine
RUN mkdir -p /app
WORKDIR /app
COPY package*.json ./
COPY  . .