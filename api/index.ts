import type { VercelRequest, VercelResponse } from '@vercel/node';
import express from 'express';
import path from 'path';

const app = express();

// Serve static files
app.use(express.static(path.join(__dirname, '../dist/public')));

// Handle all other routes by serving index.html (SPA routing)
app.get('*', (_req, _res) => {
  _res.sendFile(path.join(__dirname, '../dist/public/index.html'));
});

export default app;
