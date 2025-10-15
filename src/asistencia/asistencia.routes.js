import { Router } from "express";
import {
  registrarAsistencia,
  obtenerEstadisticasMiembro,
} from "./asistencia.controller.js";

const router = Router();

router.post("/registrarAsistencia", registrarAsistencia);
router.get("/estadisticas/:miembroId", obtenerEstadisticasMiembro);

export default router;
