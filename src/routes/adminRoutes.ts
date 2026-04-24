import { Router, Request, Response } from 'express';
import { whatsappService } from '../services/whatsappService';
const router = Router();
router.get('/health', (req, res) => res.json({ status: 'UP', timestamp: new Date().toISOString() }));
router.get('/session', async (req, res) => {
  const status = await whatsappService.getStatus();
  const info = await whatsappService.getSessionInfo();
  res.json({ status, info });
});
router.post('/restart', async (req, res) => res.json(await whatsappService.restart()));
router.get('/qr', (req, res) => {
  const qr = whatsappService.getQR();
  if (qr.qr) res.json(qr);
  else res.status(404).json({ message: 'QR Code not available' });
});
export default router;
