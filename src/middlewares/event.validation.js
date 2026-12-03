import { body } from "express-validator";
import mongoose from "mongoose";

export const validarEvento = [
  body("title")
    .trim()
    .isLength({ min: 3, max: 150 })
    .withMessage("El título debe tener entre 3 y 150 caracteres"),

  body("description")
    .trim()
    .isLength({ min: 20 })
    .withMessage("La descripción debe tener al menos 20 caracteres"),

  body("startDate")
    .isISO8601()
    .withMessage("La fecha de inicio no es válida"),

  body("endDate")
    .isISO8601()
    .withMessage("La fecha de finalización no es válida")
    .custom((fecha, { req }) => {
      return new Date(fecha) > new Date(req.body.startDate);
    })
    .withMessage("La fecha de finalización debe ser posterior al inicio"),

  body("capacity")
    .isInt({ min: 1 })
    .withMessage("La capacidad debe ser un número entero mayor que cero"),

  body("price")
    .optional()
    .isFloat({ min: 0 })
    .withMessage("El precio no puede ser negativo"),

  body("status")
    .optional()
    .isIn(["scheduled", "cancelled", "finished"])
    .withMessage("El estado del evento no es válido"),

  body("location.venue")
    .trim()
    .isLength({ min: 3, max: 100 })
    .withMessage("El lugar debe tener entre 3 y 100 caracteres"),

  body("location.address")
    .trim()
    .isLength({ min: 5, max: 150 })
    .withMessage("La dirección debe tener entre 5 y 150 caracteres"),

  body("location.city")
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage("La ciudad debe tener entre 2 y 50 caracteres"),

  body("categories")
    .optional()
    .isArray()
    .withMessage("Las categorías deben enviarse como una lista"),

  body("categories.*")
    .optional()
    .custom((id) => mongoose.Types.ObjectId.isValid(id))
    .withMessage("Una de las categorías tiene un ID inválido"),
];
