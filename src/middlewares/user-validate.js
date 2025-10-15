import { body, param } from "express-validator";
import { usernameExist, emailExist } from "../helpers/db-validators.js";
import { validarCampos } from "./validar-campos.js";
import { handleErrors } from "./handle-errors.js";
import { validateJWT } from "./validate-jwt.js";

export const validatorRegister = [
  validateJWT
];

export const validatorLogin = [
    body("email").notEmpty().withMessage("El usuario o correo es obligatorio"),
    body("password").notEmpty().withMessage("La contraseña es obligatoria"),
    validarCampos,
    handleErrors
];

export const validatorUpdateUser = [
  validateJWT,
  body("name").optional().isLength({ max: 30 }).withMessage("Name cannot exceed 30 characters"),
  body("surname").optional().isLength({ max: 30 }).withMessage("Surname cannot exceed 30 characters"),
  body("username").optional().isLength({ max: 30 }).withMessage("Username cannot exceed 30 characters"),
  body("email").optional().isEmail().withMessage("Invalid email format"),
  body("phone").optional().isLength({ min: 8 }).withMessage("Phone number must be at least 8 digits"),
  validarCampos,
  handleErrors
];