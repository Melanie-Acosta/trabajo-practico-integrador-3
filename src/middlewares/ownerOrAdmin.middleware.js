export const ownerOrAdminMiddleware = (req, res, next) => {
  const usuarioId = req.usuario?.id || req.usuario?._id;
  const propietarioId = req.recurso?.organizer?.toString();

  if (!usuarioId) {
    return res.status(401).json({
      mensaje: "Debes iniciar sesión",
    });
  }

  if (
    req.usuario.role !== "admin" &&
    usuarioId !== propietarioId
  ) {
    return res.status(403).json({
      mensaje: "No tienes permisos para realizar esta acción",
    });
  }

  next();
};
