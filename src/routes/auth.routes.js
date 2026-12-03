import { Router } from "express";
import {
  registrarUsuario,
  iniciarSesion,
  obtenerPerfil,
  actualizarPerfil,
  cerrarSesion,
} from "../controllers/auth.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import {
  validarRegistro,
  validarLogin,
  validarActualizarPerfil,
} from "../middlewares/user.validation.js";
import { manejarErroresValidacion } from "../middlewares/validation.middleware.js";

const router = Router();

router.post("/register", validarRegistro, manejarErroresValidacion, registrarUsuario);
router.post("/login", validarLogin, manejarErroresValidacion, iniciarSesion);
router.get("/profile", authMiddleware, obtenerPerfil);
router.put("/profile", authMiddleware, validarActualizarPerfil, manejarErroresValidacion, actualizarPerfil);
router.post("/logout", authMiddleware, cerrarSesion);

export default router;
