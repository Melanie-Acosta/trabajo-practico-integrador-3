import { matchedData } from "express-validator";
import { UserModel } from "../models/user.model.js";
import { EventModel } from "../models/event.model.js";

export const obtenerUsuarios = async (req, res) => {
  try {
    const usuarios = await UserModel.find()
      .select("-password")
      .populate("events");

    return res.status(200).json(usuarios);
  } catch (error) {
    return res.status(500).json({
      mensaje: "Error al obtener los usuarios",
      error: error.message,
    });
  }
};

export const obtenerUsuarioPorId = async (req, res) => {
  try {
    const usuario = await UserModel.findById(req.params.id)
      .select("-password")
      .populate("events");

    if (!usuario) {
      return res.status(404).json({
        mensaje: "Usuario no encontrado",
      });
    }

    return res.status(200).json(usuario);
  } catch (error) {
    return res.status(500).json({
      mensaje: "Error al obtener el usuario",
      error: error.message,
    });
  }
};

export const actualizarUsuario = async (req, res) => {
  try {
    const datos = matchedData(req);

    const usuario = await UserModel.findById(req.params.id);

    if (!usuario) {
      return res.status(404).json({
        mensaje: "Usuario no encontrado",
      });
    }

    if (datos.username || datos.email) {
      const condiciones = [];

      if (datos.username) condiciones.push({ username: datos.username });
      if (datos.email) condiciones.push({ email: datos.email });

      const existente = await UserModel.findOne({
        _id: { $ne: usuario._id },
        $or: condiciones,
      });

      if (existente) {
        return res.status(400).json({
          mensaje: "El nombre de usuario o correo ya está registrado",
        });
      }
    }

    if (datos.password) {
      return res.status(400).json({
        mensaje: "La contraseña debe modificarse desde el flujo de autenticación",
      });
    }

    Object.assign(usuario, datos);
    await usuario.save();

    const respuesta = usuario.toObject();
    delete respuesta.password;

    return res.status(200).json({
      mensaje: "Usuario actualizado correctamente",
      usuario: respuesta,
    });
  } catch (error) {
    return res.status(500).json({
      mensaje: "Error al actualizar el usuario",
      error: error.message,
    });
  }
};

export const eliminarUsuario = async (req, res) => {
  try {
    const usuario = await UserModel.findById(req.params.id);

    if (!usuario) {
      return res.status(404).json({
        mensaje: "Usuario no encontrado",
      });
    }

    usuario.deletedAt = new Date();
    await usuario.save();

    await EventModel.deleteMany({
      organizer: usuario._id,
    });

    return res.status(200).json({
      mensaje: "Usuario eliminado correctamente",
    });
  } catch (error) {
    return res.status(500).json({
      mensaje: "Error al eliminar el usuario",
      error: error.message,
    });
  }
};

