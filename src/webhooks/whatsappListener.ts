import { Client } from 'whatsapp-web.js';
import { webhookService } from '../services/webhookService';
import { WebhookEvent } from '../types/webhook';
import { logger } from '../utils/logger';

class WhatsappListener {
  public registerEvents(client: Client) {
    const events: WebhookEvent[] = ['qr','ready','authenticated','auth_failure','loading_screen','message','message_create','message_ack','message_reaction','media_uploaded','group_join','group_leave','group_update','disconnected','change_state','contact_changed','incoming_call','vote_update'];
    events.forEach((event) => {
      client.on(event as any, (data: any) => {
        logger.debug(`Event captured: ${event}`);
        webhookService.sendWebhook(event, data || {});
      });
    });
  }
}
export const whatsappListener = new WhatsappListener();
