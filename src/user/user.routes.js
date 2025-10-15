import { Router } from "express";
import { actualizarUsuario, crearUsuario, eliminarUsuario, obtenerActividadesDeMiembro, obtenerUsuarioPorId, obtenerUsuarios } from "./user.controller.js"
import { validatorRegister } from "../middlewares/user-validate.js";

const router = Router();

router.post("/registrar-miembro", validatorRegister, crearUsuario);
router.get("/listarUsuario", obtenerUsuarios)
router.get("/usuario/:id", obtenerUsuarioPorId)
router.put("/editarUsuario/:id",actualizarUsuario)
router.delete("/eliminarUsuario/:id", eliminarUsuario)
router.get("/actividadesMiembro/:id", obtenerActividadesDeMiembro)

export default router;