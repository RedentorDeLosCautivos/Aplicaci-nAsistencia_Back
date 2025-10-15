import { Router } from "express";
import {
  crearActividad,
  obtenerActividades,
  obtenerActividadPorId,
  actualizarActividad,
  eliminarActividad,
  obtenerAsistentesDeActividad,
} from "./actividad.controller.js";

const router = Router();

router.post("/agregarActividad", crearActividad);
router.get("/listarActividad", obtenerActividades);
router.get("/buscarActividad/:id", obtenerActividadPorId);
router.put("/editarActividad/:id", actualizarActividad);
router.delete("/eliminarActividad/:id", eliminarActividad);
router.get("/miembrosActividad/:id", obtenerAsistentesDeActividad)

export default router;
