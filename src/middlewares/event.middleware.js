import mongoose from "mongoose";
import { EventModel } from "../models/event.model.js";

export const cargarEvento = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        mensaje: "El ID del evento no es válido",
      });
    }

    const evento = await EventModel.findById(req.params.id);

    if (!evento) {
      return res.status(404).json({
        mensaje: "Evento no encontrado",
      });
    }

    req.recurso = evento;

    next();
  } catch (error) {
    return res.status(500).json({
      mensaje: "Error al buscar el evento",
      error: error.message,
    });
  }
};
