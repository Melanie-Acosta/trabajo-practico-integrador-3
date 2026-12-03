
import { body } from "express-validator";

export const validarRegistro = [
  body("username")
    .trim()
    .isLength({ min: 3, max: 20 })
    .withMessage("El nombre de usuario debe tener entre 3 y 20 caracteres")
    .matches(/^[a-zA-Z0-9]+$/)
    .withMessage("El nombre de usuario solo puede contener letras y números"),

  body("email")
    .trim()
    .isEmail()
    .withMessage("Debes ingresar un correo electrónico válido")
    .normalizeEmail(),

  body("password")
    .isLength({ min: 8 })
    .withMessage("La contraseña debe tener al menos 8 caracteres")
    .matches(/[a-z]/)
    .withMessage("Debe contener una letra minúscula")
    .matches(/[A-Z]/)
    .withMessage("Debe contener una letra mayúscula")
    .matches(/[0-9]/)
    .withMessage("Debe contener un número"),

  body("profile.firstName")
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage("El nombre debe tener entre 2 y 50 caracteres")
    .matches(/^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]+$/)
    .withMessage("El nombre solo puede contener letras"),

  body("profile.lastName")
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage("El apellido debe tener entre 2 y 50 caracteres")
    .matches(/^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]+$/)
    .withMessage("El apellido solo puede contener letras"),

  body("profile.birthDate")
    .optional({ values: "falsy" })
    .isISO8601()
    .withMessage("Debes ingresar una fecha válida")
    .custom((fecha) => new Date(fecha) <= new Date())
    .withMessage("La fecha de nacimiento no puede ser futura"),

  body("profile.phone")
    .optional({ values: "falsy" })
    .matches(/^\d{8,15}$/)
    .withMessage("El teléfono debe tener entre 8 y 15 dígitos"),
];

export const validarLogin = [
  body("identificador")
    .trim()
    .notEmpty()
    .withMessage("Debes ingresar tu usuario o correo electrónico"),

  body("password")
    .notEmpty()
    .withMessage("Debes ingresar tu contraseña"),
];

export const validarActualizarPerfil = [
  body("username")
    .optional()
    .trim()
    .isLength({ min: 3, max: 20 })
    .withMessage("El nombre de usuario debe tener entre 3 y 20 caracteres")
    .matches(/^[a-zA-Z0-9]+$/)
    .withMessage("El nombre de usuario solo puede contener letras y números"),

  body("email")
    .optional()
    .trim()
    .isEmail()
    .withMessage("Debes ingresar un correo electrónico válido")
    .normalizeEmail(),

  body("profile.firstName")
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage("El nombre debe tener entre 2 y 50 caracteres")
    .matches(/^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]+$/)
    .withMessage("El nombre solo puede contener letras"),

  body("profile.lastName")
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage("El apellido debe tener entre 2 y 50 caracteres")
    .matches(/^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]+$/)
    .withMessage("El apellido solo puede contener letras"),

  body("profile.birthDate")
    .optional()
    .isISO8601()
    .withMessage("Debes ingresar una fecha válida")
    .custom((fecha) => new Date(fecha) <= new Date())
    .withMessage("La fecha de nacimiento no puede ser futura"),

  body("profile.phone")
    .optional()
    .matches(/^\d{8,15}$/)
    .withMessage("El teléfono debe tener entre 8 y 15 dígitos"),
];
