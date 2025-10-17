import User from "./user.model.js";
import Actividad from "../actividad/actividad.model.js";

export const crearUsuario = async (req, res) => {
  try {
    const usuario = new User(req.body);
    await usuario.save();

    res.status(201).json({
      message: "Usuario creado correctamente",
      usuario: {
        uid: usuario._id,
        nombre: usuario.nombre,
        apellido: usuario.apellido,
        dpi: usuario.dpi,
        correo: usuario.correo,
        telefono: usuario.telefono,
        direccion: usuario.direccion,
        fechaNacimiento: usuario.fechaNacimiento,
        fechaIngreso: usuario.fechaIngreso,
        state: usuario.state,
        qrDataUrl: usuario.qrDataUrl,
        codigoQr: usuario.codigoQr,
        porcentajeAsistencia: usuario.porcentajeAsistencia
      },
    });
  } catch (err) {
    res.status(500).json({
      message: "Error creando usuario",
      error: err.message,
    });
  }
};

export const obtenerUsuarios = async (req, res) => {
  try {
    const usuarios = await User.find({ state: true }).select(
      "nombre apellido correo telefono direccion asistencia porcentajeAsistencia qrDataUrl codigoQr"
    );

    res.status(200).json({
      total: usuarios.length,
      usuarios,
    });
  } catch (err) {
    res.status(500).json({
      message: "Error obteniendo usuarios",
      error: err.message,
    });
  }
};

export const obtenerUsuarioPorId = async (req, res) => {
  try {
    const { id } = req.params;

    const usuario = await User.findOne({ _id: id, state: true })

    if (!usuario) {
      return res.status(404).json({
        message: "Usuario no encontrado",
      });
    }

    return res.status(200).json({
      message: "Usuario retrieved successfully",
      usuario,
    });
  } catch (err) {
    return res.status(500).json({
      message: "Failed to retrieve usuario",
      error: err.message,
    });
  }
};


export const actualizarUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, apellido, correo, telefono, direccion } = req.body;

    const usuario = await User.findByIdAndUpdate(
      {_id: id},
      { nombre, apellido, correo, telefono, direccion },
      { new: true }
    );

    if (!usuario) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }

    res.status(200).json({
      message: "Usuario actualizado correctamente",
      usuario,
    });
  } catch (err) {
    res.status(500).json({
      message: "Error actualizando usuario",
      error: err.message,
    });
  }
};

export const eliminarUsuario = async (req, res) => {
  try {
    const { id } = req.params;

    const usuario = await User.findByIdAndUpdate(
      id,
      { state: false },
      { new: true }
    );

    if (!usuario) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }

    res.status(200).json({
      message: "Usuario eliminado correctamente (eliminación lógica)",
      usuario,
    });
  } catch (err) {
    res.status(500).json({
      message: "Error eliminando usuario",
      error: err.message,
    });
  }
};

export const obtenerActividadesDeMiembro = async (req, res) => {
  try {
    const { id } = req.params;

    const miembro = await User.findById(id);
    if (!miembro) {
      return res.status(404).json({ message: "Miembro no encontrado" });
    }

    const actividades = await Actividad.find({
      "asistentes.miembro": id,
      state: true,
    }).select("nombre descripcion fecha");

    res.status(200).json({
      miembro: `${miembro.nombre} ${miembro.apellido}`,
      totalAsistencias: actividades.length,
      actividades,
    });
  } catch (err) {
    res.status(500).json({
      message: "Error obteniendo actividades del miembro",
      error: err.message,
    });
  }
};
