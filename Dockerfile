# Static image: only the built files, no URL or other environment data.
# nginx (geoimagenet-compose) mounts /usr/share/frontend and generates /config.js.
FROM node:11.9-alpine AS build
WORKDIR /code
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npx webpack --config webpack.prod.js

FROM busybox:1.36@sha256:73aaf090f3d85aa34ee199857f03fa3a95c8ede2ffd4cc2cdb5b94e566b11662
COPY --from=build /code/dist /usr/share/frontend
# mountpoint for compose's ./static/pdf bind mount
RUN mkdir /usr/share/frontend/pdf
