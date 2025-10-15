import mongoose, { Schema } from "mongoose";
import QRCode from "qrcode";
import jwt from "jsonwebtoken";
import { v4 as uuidv4 } from "uuid";

const JWT_SECRET = process.env.QR_SECRET || "clave-super-secreta";

const UserSchema = new Schema(
  {
    nombre: { type: String, required: [true, "Nombre es requerido"], maxLength: [30, "Nombre no puede exceder 30 caracteres"] },
    apellido: { type: String, required: [true, "Apellido es requerido"], maxLength: [30, "Apellido no puede exceder 30 caracteres"] },
    dpi: {type: String, unique: true, required: [true, "DPI es requerido"]},
    correo: { type: String, required: [true, "Correo es requerido"], unique: true },
    telefono: { type: String, required: true, minLength: [8, "Teléfono debe tener al menos 8 dígitos"] },
    direccion: { type: String, required: true, minLength: [5, "Dirección debe tener al menos 5 caracteres"] },
    fechaNacimiento : {type: Date, required: true},
    fechaIngreso : {type: Date, required: true},
    asistencia: { type: Number, default: 0 },
    porcentajeAsistencia: {type: Number, default: 0},
    codigoQr: { type: String, unique: true }, 
    qrDataUrl: { type: String }, 
    state: { type: Boolean, default: true },
  },
  {
    versionKey: false,
    timestamps: true, 
  }
);

UserSchema.pre("save", async function (next) {
  if (this.isNew) {
    try {
      const payload = { tipo: "miembro", id: this._id, jti: uuidv4() };

      const token = jwt.sign(payload, JWT_SECRET, { expiresIn: "365d" });
      this.codigoQr = token;

      const qrImage = await QRCode.toDataURL(token);
      this.qrDataUrl = qrImage;

      next();
    } catch (err) {
      next(err);
    }
  } else {
    next();
  }
});

UserSchema.methods.toJSON = function () {
  const { _id, ...usuario } = this.toObject();
  usuario.uid = _id;
  return usuario;
};

export default mongoose.model("User", UserSchema);
