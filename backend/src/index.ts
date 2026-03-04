import express from 'express';
import cors from 'cors';
import accountsRouter from './routes/accounts';
import { config } from './config';

import { WarmupScheduler } from './warmup';

const app = express();

app.use(cors({ origin: config.corsOrigin }));
app.use(express.json());

app.use('/api/accounts', accountsRouter);

// Initialize schedule
const warmupScheduler = new WarmupScheduler();
warmupScheduler.start();

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

// --- Global error handlers ---
// These ensure that a crashing Puppeteer instance never kills the server.

process.on('unhandledRejection', (reason) => {
  console.error('[UNHANDLED REJECTION]', reason);
});

process.on('uncaughtException', (err) => {
  console.error('[UNCAUGHT EXCEPTION]', err);
  // Do NOT call process.exit — let the server keep running.
});

app.listen(config.port, () => {
  console.log(`Backend running on http://localhost:${config.port}`);
});
