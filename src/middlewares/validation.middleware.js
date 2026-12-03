import { validationResult } from "express-validator";

export const manejarErroresValidacion = (req, res, next) => {
  const errores = validationResult(req);

  if (!errores.isEmpty()) {
    return res.status(400).json({
      mensaje: "Error en los datos enviados",
      errores: errores.array(),
    });
  }

  next();
};
