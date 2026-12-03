import { matchedData } from "express-validator";
import mongoose from "mongoose";
import { EventModel } from "../models/event.model.js";
import { CategoryModel } from "../models/category.model.js";

export const crearEvento = async (req, res) => {
  try {
    const datos = matchedData(req);

    const eventoExistente = await EventModel.findOne({
      title: datos.title,
    });

    if (eventoExistente) {
      return res.status(400).json({
        mensaje: "Ya existe un evento con ese título",
      });
    }

    if (datos.categories?.length) {
      const categorias = await CategoryModel.countDocuments({
        _id: { $in: datos.categories },
      });

      if (categorias !== datos.categories.length) {
        return res.status(400).json({
          mensaje: "Una o más categorías no existen",
        });
      }
    }

    const evento = await EventModel.create({
      ...datos,
      organizer: req.usuario.id,
    });

    return res.status(201).json({
      mensaje: "Evento creado correctamente",
      evento,
    });
  } catch (error) {
    return res.status(500).json({
      mensaje: "Error al crear el evento",
      error: error.message,
    });
  }
};

export const obtenerEventos = async (req, res) => {
  try {
    const eventos = await EventModel.find()
      .populate("organizer", "username email")
      .populate("categories");

    return res.status(200).json(eventos);
  } catch (error) {
    return res.status(500).json({
      mensaje: "Error al obtener los eventos",
      error: error.message,
    });
  }
};

export const obtenerMisEventos = async (req, res) => {
  try {
    const eventos = await EventModel.find({
      organizer: req.usuario.id,
    }).populate("categories");

    return res.status(200).json(eventos);
  } catch (error) {
    return res.status(500).json({
      mensaje: "Error al obtener tus eventos",
      error: error.message,
    });
  }
};

export const obtenerEventoPorId = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        mensaje: "El ID del evento no es válido",
      });
    }

    const evento = await EventModel.findById(req.params.id)
      .populate("organizer", "username email")
      .populate("categories");

    if (!evento) {
      return res.status(404).json({
        mensaje: "Evento no encontrado",
      });
    }

    return res.status(200).json(evento);
  } catch (error) {
    return res.status(500).json({
      mensaje: "Error al obtener el evento",
      error: error.message,
    });
  }
};

export const actualizarEvento = async (req, res) => {
  try {
    const datos = matchedData(req);

    const evento = await EventModel.findById(req.params.id);

    if (!evento) {
      return res.status(404).json({
        mensaje: "Evento no encontrado",
      });
    }

    if (datos.title) {
      const existente = await EventModel.findOne({
        title: datos.title,
        _id: { $ne: evento._id },
      });

      if (existente) {
        return res.status(400).json({
          mensaje: "Ya existe un evento con ese título",
        });
      }
    }

    if (datos.categories?.length) {
      const categorias = await CategoryModel.countDocuments({
        _id: { $in: datos.categories },
      });

      if (categorias !== datos.categories.length) {
        return res.status(400).json({
          mensaje: "Una o más categorías no existen",
        });
      }
    }

    Object.assign(evento, datos);
    await evento.save();

    return res.status(200).json({
      mensaje: "Evento actualizado correctamente",
      evento,
    });
  } catch (error) {
    return res.status(500).json({
      mensaje: "Error al actualizar el evento",
      error: error.message,
    });
  }
};

export const eliminarEvento = async (req, res) => {
  try {
    const evento = await EventModel.findById(req.params.id);

    if (!evento) {
      return res.status(404).json({
        mensaje: "Evento no encontrado",
      });
    }

    await evento.deleteOne();

    return res.status(200).json({
      mensaje: "Evento eliminado correctamente",
    });
  } catch (error) {
    return res.status(500).json({
      mensaje: "Error al eliminar el evento",
      error: error.message,
    });
  }
};
