import { Client, LocalAuth } from 'whatsapp-web.js';
import { registrarHandlerQr } from '../handlers/qr.handler';
import { registrarHandlerAuth } from '../handlers/auth.handler';
import { registrarHandlerReady } from '../handlers/ready.handler';
import { registrarHandlerMessage } from '../handlers/message.handler';
import { registrarHandlerDisconnected } from '../handlers/disconnected.handler';

export const iniciarWpp = async (): Promise<void> => {
  const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: {
      headless: false,
      args: ['--no-sandbox'],
      protocolTimeout: 120000, // 60 segundos
    },
  });

  registrarHandlerQr(client);
  registrarHandlerAuth(client);
  registrarHandlerReady(client);
  registrarHandlerMessage(client);
  registrarHandlerDisconnected(client);

  client.initialize();
};
