import app from './app';
import { config } from './config';
import { logger } from './utils/logger';
import { whatsappService } from './services/whatsappService';

const PORT = config.port;
app.listen(PORT, async () => {
  logger.info(`Server is running on port ${PORT}`);
  try {
    await whatsappService.initialize();
  } catch (error: any) {
    logger.error(`Failed to initialize WhatsApp: ${error.message}`);
  }
});
