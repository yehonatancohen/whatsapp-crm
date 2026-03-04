import { Router, Request, Response } from 'express';
import { ClientManager } from '../services/ClientManager';

const router = Router();
const manager = ClientManager.getInstance();

// GET /api/accounts — list all accounts with their current status
router.get('/', (_req: Request, res: Response) => {
  res.json(manager.getAllAccounts());
});

// GET /api/accounts/:id/qr — get QR code for a specific account
router.get('/:id/qr', (req: Request, res: Response) => {
  const account = manager.getAccount(req.params.id);

  if (!account) {
    res.status(404).json({ error: 'Account not found' });
    return;
  }

  if (!account.qrCode) {
    res.status(404).json({ error: 'No QR code available', status: account.status });
    return;
  }

  res.json({ id: account.id, qrCode: account.qrCode });
});

// POST /api/accounts — initialize a new account { id, proxy }
router.post('/', (req: Request, res: Response) => {
  const { id, proxy } = req.body;

  if (!id) {
    res.status(400).json({ error: '"id" is required' });
    return;
  }

  if (!/^[a-zA-Z0-9_-]+$/.test(id)) {
    res.status(400).json({ error: 'Invalid ID. Only letters, numbers, hyphens and underscores are allowed.' });
    return;
  }

  try {
    const account = manager.addAccount(id, proxy || undefined);
    res.status(201).json(account);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    res.status(409).json({ error: message });
  }
});

// DELETE /api/accounts/:id — tear down and remove an account
router.delete('/:id', async (req: Request, res: Response) => {
  const removed = await manager.removeAccount(req.params.id);

  if (!removed) {
    res.status(404).json({ error: 'Account not found' });
    return;
  }

  res.status(204).end();
});

export default router;
