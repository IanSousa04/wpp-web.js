import WAWebJS, { Client } from 'whatsapp-web.js';

export const registrarHandlerReady = (client: Client): void => {
  client.on('ready', async () => {
    console.log('Whatsapp conectado!');
  });
};
