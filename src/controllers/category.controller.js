import { matchedData } from "express-validator";
import { CategoryModel } from "../models/category.model.js";
import { EventModel } from "../models/event.model.js";

export const crearCategoria = async (req, res) => {
  try {
    const datos = matchedData(req);

    const existente = await CategoryModel.findOne({
      name: datos.name,
    });

    if (existente) {
      return res.status(400).json({
        mensaje: "Ya existe una categoría con ese nombre",
      });
    }

    const categoria = await CategoryModel.create(datos);

    return res.status(201).json({
      mensaje: "Categoría creada correctamente",
      categoria,
    });
  } catch (error) {
    return res.status(500).json({
      mensaje: "Error al crear la categoría",
      error: error.message,
    });
  }
};

export const obtenerCategorias = async (req, res) => {
  try {
    const categorias = await CategoryModel.find();

    return res.status(200).json(categorias);
  } catch (error) {
    return res.status(500).json({
      mensaje: "Error al obtener las categorías",
      error: error.message,
    });
  }
};

export const obtenerCategoriaPorId = async (req, res) => {
  try {
    const categoria = await CategoryModel.findById(req.params.id)
      .populate("events");

    if (!categoria) {
      return res.status(404).json({
        mensaje: "Categoría no encontrada",
      });
    }

    return res.status(200).json(categoria);
  } catch (error) {
    return res.status(500).json({
      mensaje: "Error al obtener la categoría",
      error: error.message,
    });
  }
};

export const actualizarCategoria = async (req, res) => {
  try {
    const datos = matchedData(req);

    const categoria = await CategoryModel.findById(req.params.id);

    if (!categoria) {
      return res.status(404).json({
        mensaje: "Categoría no encontrada",
      });
    }

    if (datos.name) {
      const existente = await CategoryModel.findOne({
        name: datos.name,
        _id: { $ne: categoria._id },
      });

      if (existente) {
        return res.status(400).json({
          mensaje: "Ya existe una categoría con ese nombre",
        });
      }
    }

    Object.assign(categoria, datos);
    await categoria.save();

    return res.status(200).json({
      mensaje: "Categoría actualizada correctamente",
      categoria,
    });
  } catch (error) {
    return res.status(500).json({
      mensaje: "Error al actualizar la categoría",
      error: error.message,
    });
  }
};

export const eliminarCategoria = async (req, res) => {
  try {
    const categoria = await CategoryModel.findById(req.params.id);

    if (!categoria) {
      return res.status(404).json({
        mensaje: "Categoría no encontrada",
      });
    }

    await EventModel.updateMany(
      { categories: categoria._id },
      { $pull: { categories: categoria._id } }
    );

    await categoria.deleteOne();

    return res.status(200).json({
      mensaje: "Categoría eliminada correctamente",
    });
  } catch (error) {
    return res.status(500).json({
      mensaje: "Error al eliminar la categoría",
      error: error.message,
    });
  }
};
