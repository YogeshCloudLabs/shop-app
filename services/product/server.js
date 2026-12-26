const app = require('./app');
const port = process.env.PORT || 3002;
const server = app.listen(port, () => console.log('product-service on ' + port));
process.on('SIGTERM', () => server.close());
