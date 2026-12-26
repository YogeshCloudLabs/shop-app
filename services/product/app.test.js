const test = require('node:test');
const assert = require('node:assert');
const app = require('./app');

test('health check returns ok', async () => {
  await new Promise((done) => app.listen(0, done));
  const res = await fetch(`http://localhost:${app.address().port}/health`);
  assert.strictEqual(res.status, 200);
  app.close();
});
