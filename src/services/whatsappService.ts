import { Client, LocalAuth } from 'whatsapp-web.js';
import { logger } from '../utils/logger';
import { whatsappListener } from '../webhooks/whatsappListener';

class WhatsappService {
  private client: Client;
  private qrCode: string | null = null;
  private isReady: boolean = false;
  constructor() {
    this.client = new Client({
      authStrategy: new LocalAuth(),
      puppeteer: { args: ['--no-sandbox', '--disable-setuid-sandbox'] },
    });
    this.setupListeners();
  }
  private setupListeners() {
    this.client.on('qr', (qr) => { this.qrCode = qr; logger.info('QR Code received'); });
    this.client.on('ready', () => { this.isReady = true; this.qrCode = null; logger.info('WhatsApp Client is ready!'); });
    this.client.on('disconnected', (reason) => { this.isReady = false; logger.warn(`WhatsApp Client was disconnected: ${reason}`); });
    whatsappListener.registerEvents(this.client);
  }
  public async initialize() {
    logger.info('Initializing WhatsApp Client...');
    await this.client.initialize();
  }
  public async getStatus() {
    try {
      const state = await this.client.getState();
      return { state, ready: this.isReady };
    } catch { return { state: 'DISCONNECTED', ready: this.isReady }; }
  }
  public getQR() { return { qr: this.qrCode }; }
  public async getSessionInfo() {
    if (!this.isReady) return null;
    return { pushname: this.client.info.pushname, wid: this.client.info.wid, platform: this.client.info.platform };
  }
  public async restart() {
    this.isReady = false; this.qrCode = null;
    try {
      await this.client.destroy();
      await this.initialize();
      return { success: true, message: 'Client restarted' };
    } catch (error: any) { return { success: false, message: error.message }; }
  }
  public getClient() { return this.client; }
}
export const whatsappService = new WhatsappService();
