import * as fs from "fs";
import WAWebJS, { Client } from "whatsapp-web.js";
import { WWEBJS_AUTH_PATH, WWEBJS_CACHE_PATH } from "../config";

export const registrarHandlerDisconnected = (client: Client): void => {
  client.on("disconnected", (_reason: WAWebJS.WAState) => {
    console.log("WhatsApp está desconectado!");
    client.destroy();

    try {
      fs.rmSync(WWEBJS_AUTH_PATH, { recursive: true, force: true });
      fs.rmSync(WWEBJS_CACHE_PATH, { recursive: true, force: true });
      console.log("Diretório removido com sucesso.");
    } catch (err) {
      console.error("Erro ao remover o diretório:", err);
    }

    setTimeout(() => {
      client.initialize();
    }, 5000);
  });
};
