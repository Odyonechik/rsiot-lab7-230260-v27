FROM node:22-alpine
ENV NODE_ENV=production APP_NAME=alerts APP_PORT=8107
WORKDIR /app
COPY package.json ./
COPY server.js ./
USER 65532:65532
EXPOSE 8107
HEALTHCHECK --interval=10s --timeout=3s --start-period=5s --retries=3 CMD node -e "fetch('http://127.0.0.1:8107/healthz').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["node", "server.js"]
