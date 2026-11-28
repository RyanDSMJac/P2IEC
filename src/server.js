// Importa a aplicação HTTP.
import { createServer } from "node:http";
import app from "./app.js";

// Usa a porta do ambiente ou 3000 no desenvolvimento.
const PORT = Number(process.env.PORT) || 3000;

// Cria e inicia o servidor HTTP.
const server = createServer(app);
server.listen(PORT, "0.0.0.0", () => {
  console.log(`LAB40 disponível na porta ${PORT}`);
});