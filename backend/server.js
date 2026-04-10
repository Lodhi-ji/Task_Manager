import express from 'express';
import { fileURLToPath } from 'url';
import tasksRouter from './routes/tasks.js';

export const app = express();

// CORS middleware
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }
  next();
});

// JSON body parser
app.use(express.json());

// Malformed JSON error handler
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ error: 'Invalid JSON' });
  }
  next(err);
});

// Routes
app.use('/tasks', tasksRouter);

// Global error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server only when run directly
const currentFile = fileURLToPath(import.meta.url);
if (process.argv[1] === currentFile) {
  app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
  });
}
