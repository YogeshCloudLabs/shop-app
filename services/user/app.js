const http = require('http');
const users = [{ id: 1, name: 'Asha' }];

module.exports = http.createServer((req, res) => {
  const send = (code, body) => {
    res.writeHead(code, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(body));
  };
  if (req.url === '/health') return send(200, { status: 'ok' });
  if (req.url === '/users') return send(200, users);
  const match = req.url.match(/^\/users\/(\d+)$/);
  const item = match && users.find((x) => x.id === Number(match[1]));
  return item ? send(200, item) : send(404, { error: 'not found' });
});
