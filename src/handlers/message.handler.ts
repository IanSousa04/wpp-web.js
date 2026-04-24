import WAWebJS, { Client } from "whatsapp-web.js";

export const registrarHandlerMessage = (client: Client): void => {
  client.on("message", async (_msg: WAWebJS.Message) => {});
};
