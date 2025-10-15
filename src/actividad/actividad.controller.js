import Actividad from "./actividad.model.js";

export const crearActividad = async (req, res) => {
  try {
    const { nombre, descripcion, fecha } = req.body;

    const nuevaActividad = new Actividad({ nombre, descripcion, fecha });
    await nuevaActividad.save();

    res.status(201).json({
      message: "Actividad creada correctamente",
      actividad: nuevaActividad,
    });
  } catch (err) {
    res.status(500).json({
      message: "Error creando actividad",
      error: err.message,
    });
  }
};

export const obtenerActividades = async (req, res) => {
  try {
    const actividades = await Actividad.find({ state: true }).populate("asistentes.miembro", "nombre apellido correo");
    res.status(200).json({ total: actividades.length, actividades });
  } catch (err) {
    res.status(500).json({
      message: "Error obteniendo actividades",
      error: err.message,
    });
  }
};

export const obtenerActividadPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const actividad = await Actividad.findById(id).populate("asistentes.miembro", "nombre apellido correo");

    if (!actividad || !actividad.state) {
      return res.status(404).json({ message: "Actividad no encontrada" });
    }

    res.status(200).json({ actividad });
  } catch (err) {
    res.status(500).json({
      message: "Error obteniendo actividad",
      error: err.message,
    });
  }
};

export const actualizarActividad = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, descripcion, fecha } = req.body;

    const actividad = await Actividad.findByIdAndUpdate(
      id,
      { nombre, descripcion, fecha },
      { new: true }
    );

    if (!actividad) {
      return res.status(404).json({ message: "Actividad no encontrada" });
    }

    res.status(200).json({
      message: "Actividad actualizada correctamente",
      actividad,
    });
  } catch (err) {
    res.status(500).json({
      message: "Error actualizando actividad",
      error: err.message,
    });
  }
};

export const eliminarActividad = async (req, res) => {
  try {
    const { id } = req.params;

    const actividad = await Actividad.findByIdAndUpdate(id, { state: false }, { new: true });

    if (!actividad) {
      return res.status(404).json({ message: "Actividad no encontrada" });
    }

    res.status(200).json({
      message: "Actividad eliminada correctamente (eliminación lógica)",
      actividad,
    });
  } catch (err) {
    res.status(500).json({
      message: "Error eliminando actividad",
      error: err.message,
    });
  }
};

export const obtenerAsistentesDeActividad = async (req, res) => {
  try {
    const { id } = req.params;

    const actividad = await Actividad.findById(id)
      .populate("asistentes.miembro", "nombre apellido correo telefono direccion porcentajeAsistencia asistencia")
      .select("nombre descripcion fecha asistentes");

    if (!actividad) {
      return res.status(404).json({ message: "Actividad no encontrada" });
    }

    const asistentes = actividad.asistentes
      .filter((a) => a.miembro) 
      .map((a) => ({
        uid: a.miembro._id,
        nombre: a.miembro.nombre,
        apellido: a.miembro.apellido,
        correo: a.miembro.correo,
        telefono: a.miembro.telefono,
        direccion: a.miembro.direccion,
        asistenciaTotal: a.miembro.asistencia,
        porcentajeAsistencia: `${a.miembro.porcentajeAsistencia}%`
      }));

    res.status(200).json({
      actividad: {
        id: actividad._id,
        nombre: actividad.nombre,
        descripcion: actividad.descripcion,
        fecha: actividad.fecha,
      },
      totalAsistentes: asistentes.length,
      asistentes,
    });
  } catch (err) {
    res.status(500).json({
      message: "Error obteniendo asistentes de la actividad",
      error: err.message,
    });
  }
};
