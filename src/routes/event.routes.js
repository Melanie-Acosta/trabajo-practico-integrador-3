import { Router } from "express";
import {
  crearEvento,
  obtenerEventos,
  obtenerMisEventos,
  obtenerEventoPorId,
  actualizarEvento,
  eliminarEvento,
} from "../controllers/event.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { ownerOrAdminMiddleware } from "../middlewares/ownerOrAdmin.middleware.js";
import { validarEvento } from "../middlewares/event.validation.js";
import { manejarErroresValidacion } from "../middlewares/validation.middleware.js";
import { cargarEvento } from "../middlewares/event.middleware.js";

const router = Router();

router.post("/", authMiddleware, validarEvento, manejarErroresValidacion, crearEvento);
router.get("/", authMiddleware, obtenerEventos);
router.get("/my", authMiddleware, obtenerMisEventos);
router.get("/:id", authMiddleware, obtenerEventoPorId);
router.put("/:id", authMiddleware, cargarEvento, ownerOrAdminMiddleware, validarEvento, manejarErroresValidacion, actualizarEvento);
router.delete("/:id", authMiddleware, cargarEvento, ownerOrAdminMiddleware, eliminarEvento);

export default router;
