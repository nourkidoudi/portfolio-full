require('./tracing');
const express = require('express');
const app = express();
const port = 3001;

app.get('/', (req, res) => {
  res.json({ service: 'backend', status: 'ok' });
});

app.get('/health', (req, res) => {
  res.json({ status: 'healthy' });
});

app.get('/api/data', (req, res) => {
  res.json({ message: 'Hello from Express backend', timestamp: new Date().toISOString() });
});

app.listen(port, () => {
  console.log(`Backend listening on port ${port}`);
});
