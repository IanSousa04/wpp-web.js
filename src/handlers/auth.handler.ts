import { Client } from "whatsapp-web.js";

export const registrarHandlerAuth = (client: Client): void => {
  client.on("authenticated", () => {
    console.log("AUTENTICADO");
  });

  client.on("auth_failure", (_session: string) => {
    console.log("Falha de autenticação, reiniciando...");
  });
};
