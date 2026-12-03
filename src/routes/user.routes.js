import { Router } from "express";
import {
  obtenerUsuarios,
  obtenerUsuarioPorId,
  actualizarUsuario,
  eliminarUsuario,
} from "../controllers/user.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { adminMiddleware } from "../middlewares/admin.middleware.js";

const router = Router();

router.get("/", authMiddleware, adminMiddleware, obtenerUsuarios);
router.get("/:id", authMiddleware, adminMiddleware, obtenerUsuarioPorId);
router.put("/:id", authMiddleware, adminMiddleware, actualizarUsuario);
router.delete("/:id", authMiddleware, adminMiddleware, eliminarUsuario);

export default router;
