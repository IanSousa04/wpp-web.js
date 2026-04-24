import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import { config } from './config';
import adminRoutes from './routes/adminRoutes';
import { logger } from './utils/logger';

const app = express();
app.use(helmet());
app.use(cors({ origin: config.corsOrigin }));
app.use(express.json());
app.use(rateLimit({ windowMs: config.rateLimitWindowMs, max: config.rateLimitMax }));
app.use('/', adminRoutes);
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  logger.error(`Unhandled error: ${err.message}`);
  res.status(500).json({ error: 'Internal Server Error', message: err.message });
});
export default app;
