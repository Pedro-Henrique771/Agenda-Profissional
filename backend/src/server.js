import app from "./app.js";
import connectDatabase from "./config/db.js";

const PORT = process.env.PORT || 3000;

async function startServer() {
  await connectDatabase();

  app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
  });

}


startServer();