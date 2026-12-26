FROM node:22-alpine
WORKDIR /app
COPY package.json index.js ./
COPY bin ./bin
RUN chmod +x ./bin/warnpulse-mcp.js
ENTRYPOINT ["node", "./bin/warnpulse-mcp.js"]
