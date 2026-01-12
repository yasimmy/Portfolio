import { Router, Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { authenticateToken, AuthRequest } from '../middleware/auth.js';
import { sseManager } from '../utils/sse.js';

const router = Router();

router.get('/public', (req: Request, res: Response) => {
  const clientId = uuidv4();
  sseManager.addClient(clientId, res, false);
});

router.get('/admin', authenticateToken, (req: AuthRequest, res: Response) => {
  const clientId = uuidv4();
  sseManager.addClient(clientId, res, true);
});

export default router;

