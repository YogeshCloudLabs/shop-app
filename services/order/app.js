const http = require('http');
const USER_URL = process.env.USER_URL || 'http://localhost:3001';
const PRODUCT_URL = process.env.PRODUCT_URL || 'http://localhost:3002';

async function get(url) {
  const r = await fetch(url, { signal: AbortSignal.timeout(2000) });
  if (!r.ok) throw new Error('upstream ' + r.status);
  return r.json();
}

module.exports = http.createServer(async (req, res) => {
  const send = (code, body) => {
    res.writeHead(code, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(body));
  };
  if (req.url === '/health') return send(200, { status: 'ok' });
  if (req.url !== '/orders') return send(404, { error: 'not found' });
  try {
    const [user, product] = await Promise.all([
      get(USER_URL + '/users/1'),
      get(PRODUCT_URL + '/products/1'),
    ]);
    send(200, [{ id: 1, user, product }]);
  } catch {
    send(502, { error: 'dependency unavailable' });
  }
});
