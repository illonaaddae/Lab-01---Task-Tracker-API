require('dotenv').config();

const express = require('express');

const logger = require('./middleware/logger');
const apiKey = require('./middleware/apiKey');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');
const taskRoutes = require('./routes/taskRoutes');

const app = express();

app.use(express.json());
app.use(logger);

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use('/api/tasks', apiKey, taskRoutes);

app.use(notFound);
app.use(errorHandler);

const port = process.env.PORT || 3000;
const host = process.env.HOST || '127.0.0.1';
const loopbackHosts = ['127.0.0.1', 'localhost', '::1'];

if (!loopbackHosts.includes(host) && !process.env.API_KEY) {
  console.error(`Refusing to listen on ${host} without API_KEY set`);
  process.exit(1);
}

app.listen(port, host, () => {
  console.log(`Server running on http://${host}:${port}`);
});
