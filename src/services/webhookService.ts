import axios from 'axios';
import axiosRetry from 'axios-retry';
import { config } from '../config';
import { logger } from '../utils/logger';
import { WebhookPayload, WebhookEvent } from '../types/webhook';

axiosRetry(axios, {
  retries: config.webhookRetries,
  retryDelay: axiosRetry.exponentialDelay,
  onRetry: (retryCount, error, requestConfig) => {
    logger.warn(`Retry attempt #${retryCount} for webhook ${requestConfig.url}: ${error.message}`);
  },
});

class WebhookService {
  async sendWebhook(event: WebhookEvent, data: any): Promise<void> {
    const payload: WebhookPayload = { event, timestamp: new Date().toISOString(), data };
    const urls = this.getTargetUrls(event);
    if (urls.length === 0) return;
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (config.webhookAuthToken) headers['Authorization'] = `Bearer ${config.webhookAuthToken}`;
    const requests = urls.map(async (url) => {
      try {
        await axios.post(url, payload, { headers, timeout: config.webhookTimeout });
        logger.info(`Webhook event "${event}" sent to ${url}`);
      } catch (error: any) {
        logger.error(`Failed to send webhook "${event}" to ${url}: ${error.message}`);
      }
    });
    await Promise.allSettled(requests);
  }
  private getTargetUrls(event: WebhookEvent): string[] {
    const urls: string[] = [];
    if (config.globalWebhookUrl) urls.push(config.globalWebhookUrl);
    const eventUrl = (config.webhookUrls as any)[event];
    if (eventUrl && eventUrl !== config.globalWebhookUrl) urls.push(eventUrl);
    return urls;
  }
}
export const webhookService = new WebhookService();
