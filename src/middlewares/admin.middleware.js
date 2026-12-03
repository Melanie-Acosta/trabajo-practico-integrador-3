export const adminMiddleware = (req, res, next) => {
  if (!req.usuario || req.usuario.role !== "admin") {
    return res.status(403).json({
      mensaje: "No tienes permisos para realizar esta acción",
    });
  }

  next();
};
