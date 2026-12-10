const http = require('node:http');

const PORT = Number(process.env.PORT || process.env.APP_PORT || 8107);
const APP_NAME = process.env.APP_NAME || 'alerts';
const VERSION = process.env.APP_VERSION || 'local';

function createServer() {
  return http.createServer((req, res) => {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');

    if (req.url === '/healthz') {
      res.writeHead(200);
      return res.end(JSON.stringify({ status: 'ok' }));
    }

    if (req.url === '/api/status' || req.url === '/') {
      res.writeHead(200);
      return res.end(JSON.stringify({
        app: APP_NAME,
        status: 'running',
        version: VERSION,
        release: 'revert-demo',
        variant: 27
      }));
    }

    res.writeHead(404);
    return res.end(JSON.stringify({ error: 'not_found' }));
  });
}

if (require.main === module) {
  const server = createServer();
  server.listen(PORT, '0.0.0.0', () => {
    console.log(`${APP_NAME} listening on ${PORT}`);
  });

  const shutdown = () => server.close(() => process.exit(0));
  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);
}

module.exports = { createServer };
