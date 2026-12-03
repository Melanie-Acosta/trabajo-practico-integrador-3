import { matchedData } from "express-validator";
import { UserModel } from "../models/user.model.js";
import { encriptarPassword, compararPassword } from "../helpers/bcrypt.helper.js";
import { generarToken } from "../helpers/jwt.helper.js";

export const registrarUsuario = async (req, res) => {
  try {
    const datos = matchedData(req);

    const usuarioExistente = await UserModel.findOne({
      $or: [
        { username: datos.username },
        { email: datos.email },
      ],
    });

    if (usuarioExistente) {
      return res.status(400).json({
        mensaje: "El nombre de usuario o correo ya está registrado",
      });
    }

    const passwordHash = await encriptarPassword(datos.password);

    const nuevoUsuario = await UserModel.create({
      ...datos,
      password: passwordHash,
      role: "user",
    });

    const usuarioRespuesta = nuevoUsuario.toObject();
    delete usuarioRespuesta.password;

    return res.status(201).json({
      mensaje: "Usuario registrado correctamente",
      usuario: usuarioRespuesta,
    });
  } catch (error) {
    return res.status(500).json({
      mensaje: "Error al registrar el usuario",
      error: error.message,
    });
  }
};

export const iniciarSesion = async (req, res) => {
  try {
    const datos = matchedData(req);

    const usuario = await UserModel.findOne({
      $or: [
        { username: datos.identificador },
        { email: datos.identificador.toLowerCase() },
      ],
    });

    if (!usuario) {
      return res.status(401).json({
        mensaje: "Credenciales incorrectas",
      });
    }

    const passwordValida = await compararPassword(
      datos.password,
      usuario.password
    );

    if (!passwordValida) {
      return res.status(401).json({
        mensaje: "Credenciales incorrectas",
      });
    }

    const token = generarToken({
      id: usuario._id.toString(),
      role: usuario.role,
    });

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 5 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      mensaje: "Sesión iniciada correctamente",
    });
  } catch (error) {
    return res.status(500).json({
      mensaje: "Error al iniciar sesión",
      error: error.message,
    });
  }
};

export const obtenerPerfil = async (req, res) => {
  try {
    const usuario = await UserModel.findById(req.usuario.id).select("-password");

    if (!usuario) {
      return res.status(404).json({
        mensaje: "Usuario no encontrado",
      });
    }

    return res.status(200).json(usuario);
  } catch (error) {
    return res.status(500).json({
      mensaje: "Error al obtener el perfil",
      error: error.message,
    });
  }
};

export const cerrarSesion = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
  });

  return res.status(200).json({
    mensaje: "Sesión cerrada correctamente",
  });
};
 

export const actualizarPerfil = async (req, res) => {
  try {
    const datos = matchedData(req);

    const usuario = await UserModel.findById(req.usuario.id);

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

    if (datos.profile) {
      usuario.profile = {
        ...usuario.profile.toObject(),
        ...datos.profile,
      };
    }

    if (datos.username) usuario.username = datos.username;
    if (datos.email) usuario.email = datos.email;

    await usuario.save();

    const respuesta = usuario.toObject();
    delete respuesta.password;

    return res.status(200).json({
      mensaje: "Perfil actualizado correctamente",
      usuario: respuesta,
    });
  } catch (error) {
    return res.status(500).json({
      mensaje: "Error al actualizar el perfil",
      error: error.message,
    });
  }
};
