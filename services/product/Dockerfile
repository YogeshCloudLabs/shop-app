FROM node:22-alpine
WORKDIR /app
COPY package.json app.js server.js ./
RUN rm -rf /usr/local/lib/node_modules /usr/local/bin/npm /usr/local/bin/npx \
    /usr/local/bin/corepack /opt/yarn-* /usr/local/bin/yarn /usr/local/bin/yarnpkg
ENV NODE_ENV=production
USER node
EXPOSE 3002
CMD ["node", "server.js"]
