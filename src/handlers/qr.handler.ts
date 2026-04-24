import { Client } from "whatsapp-web.js";

const qrcode = require("qrcode-terminal");

export const registrarHandlerQr = (client: Client): void => {
  client.on("qr", (qr: string) => {
    qrcode.generate(qr, { small: true });
  });
};
