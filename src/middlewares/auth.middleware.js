import { verificarToken } from "../helpers/jwt.helper.js";

export const authMiddleware = (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({
        mensaje: "Debes iniciar sesión para acceder",
      });
    }

    const datosUsuario = verificarToken(token);

    req.usuario = datosUsuario;

    next();
  } catch (error) {
    return res.status(401).json({
      mensaje: "Token inválido o expirado",
    });
  }
};
