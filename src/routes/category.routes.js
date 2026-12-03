import { Router } from "express";
import {
  crearCategoria,
  obtenerCategorias,
  obtenerCategoriaPorId,
  actualizarCategoria,
  eliminarCategoria,
} from "../controllers/category.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { adminMiddleware } from "../middlewares/admin.middleware.js";
import { validarCategoria } from "../middlewares/category.validation.js";
import { manejarErroresValidacion } from "../middlewares/validation.middleware.js";

const router = Router();

router.post("/", authMiddleware, adminMiddleware, validarCategoria, manejarErroresValidacion, crearCategoria);
router.get("/", authMiddleware, obtenerCategorias);
router.get("/:id", authMiddleware, obtenerCategoriaPorId);
router.put("/:id", authMiddleware, adminMiddleware, validarCategoria, manejarErroresValidacion, actualizarCategoria);
router.delete("/:id", authMiddleware, adminMiddleware, eliminarCategoria);

export default router;
