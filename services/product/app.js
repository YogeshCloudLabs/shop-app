const http = require('http');
const products = [{ id: 1, name: 'Keyboard' }];

module.exports = http.createServer((req, res) => {
  const send = (code, body) => {
    res.writeHead(code, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(body));
  };
  if (req.url === '/health') return send(200, { status: 'ok' });
  if (req.url === '/products') return send(200, products);
  const match = req.url.match(/^\/products\/(\d+)$/);
  const item = match && products.find((x) => x.id === Number(match[1]));
  return item ? send(200, item) : send(404, { error: 'not found' });
});
