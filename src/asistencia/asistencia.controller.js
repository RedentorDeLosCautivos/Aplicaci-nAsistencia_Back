import Actividad from "../actividad/actividad.model.js";
import User from "../user/user.model.js";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.QR_SECRET || "clave-super-secreta";

export const registrarAsistencia = async (req, res) => {
  try {
    const { usuarioId, actividadId } = req.body;

    if (!usuarioId || !actividadId) {
      return res.status(400).json({ message: "usuarioId y actividadId son requeridos" });
    }

    const miembro = await User.findById(usuarioId);
    if (!miembro) {
      return res.status(404).json({ message: "Miembro no encontrado" });
    }

    const actividad = await Actividad.findById(actividadId);
    if (!actividad) {
      return res.status(404).json({ message: "Actividad no encontrada" });
    }

    const yaRegistrado = actividad.asistentes.some(
      (a) => a.miembro.toString() === usuarioId
    );
    if (yaRegistrado) {
      return res.status(400).json({ message: "Asistencia ya registrada" });
    }

    actividad.asistentes.push({ miembro: usuarioId });
    await actividad.save();

    miembro.asistencia += 1;

    const totalActividades = await Actividad.countDocuments({ state: true });

    const porcentaje =
      totalActividades > 0
        ? ((miembro.asistencia / totalActividades) * 100).toFixed(2)
        : 0;

    miembro.porcentajeAsistencia = porcentaje;
    await miembro.save();

    res.status(200).json({
      message: "Asistencia registrada correctamente",
      miembro: `${miembro.nombre} ${miembro.apellido}`,
      actividad: actividad.nombre,
      asistenciaTotal: miembro.asistencia,
      porcentajeAsistencia: `${porcentaje}%`,
    });
  } catch (err) {
    res.status(500).json({
      message: "Error registrando asistencia",
      error: err.message,
    });
  }
};

export const obtenerEstadisticasMiembro = async (req, res) => {
  try {
    const { miembroId } = req.params;

    const miembro = await User.findById(miembroId);
    if (!miembro) {
      return res.status(404).json({ message: "Miembro no encontrado" });
    }

    const actividades = await Actividad.find({ state: true });
    const totalActividades = actividades.length;

    // Contar actividades en las que el miembro asistió
    const totalAsistencias = actividades.filter((a) =>
      a.asistentes.some((as) => as.miembro.toString() === miembroId)
    ).length;

    const porcentaje =
      totalActividades > 0
        ? ((totalAsistencias / totalActividades) * 100).toFixed(2)
        : 0;

    res.status(200).json({
      miembro: `${miembro.nombre} ${miembro.apellido}`,
      totalActividades,
      totalAsistencias,
      porcentajeAsistencia: `${porcentaje}%`,
    });
  } catch (err) {
    res.status(500).json({
      message: "Error obteniendo estadísticas",
      error: err.message,
    });
  }
};
