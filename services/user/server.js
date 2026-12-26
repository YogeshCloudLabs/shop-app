const app = require('./app');
const port = process.env.PORT || 3001;
const server = app.listen(port, () => console.log('user-service on ' + port));
process.on('SIGTERM', () => server.close());
