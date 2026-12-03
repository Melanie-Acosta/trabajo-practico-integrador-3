
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import "dotenv/config";

import { conectarDB } from "./src/config/database.js";

const app = express();
const PORT = process.env.PORT || 3005;


// Middlewares
app.use(cors());
app.use(express.json());
app.use(cookieParser());

// Ruta inicial para comprobar que la API funciona
app.get("/", (req, res) => {
  res.status(200).json({
    mensaje: "API de eventos funcionando correctamente",
  });
});

// Inicio del servidor
const iniciarServidor = async () => {
  try {
    await conectarDB();

    app.listen(PORT, () => {
      console.log(`Servidor escuchando en el puerto ${PORT}`);
    });
  } catch (error) {
    console.error("Error al iniciar el servidor:", error.message);
    process.exit(1);
  }
};

iniciarServidor();


