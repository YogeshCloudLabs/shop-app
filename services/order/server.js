const app = require('./app');
const port = process.env.PORT || 3003;
const server = app.listen(port, () => console.log('order-service on ' + port));
process.on('SIGTERM', () => server.close());
