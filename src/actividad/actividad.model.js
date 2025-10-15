import mongoose, { Schema } from "mongoose";

const ActividadSchema = new Schema(
  {
    nombre: { type: String, required: true },
    descripcion: { type: String },
    fecha: { type: Date, required: true },
    asistentes: [
      {
        miembro: { type: Schema.Types.ObjectId, ref: "User" },
      },
    ],
    state: { type: Boolean, default: true },
  },
  {
    versionKey: false,
    timestamps: true,
  }
);

ActividadSchema.methods.toJSON = function () {
  const { _id, ...actividad } = this.toObject();
  actividad.uid = _id;
  return actividad;
};


export default mongoose.model("Actividad", ActividadSchema);
