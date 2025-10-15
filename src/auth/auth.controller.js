import { verify } from "argon2";
import { generateJWT } from "../helpers/generate-jwt.js";
import { hash } from "argon2";

let hashedPasswordCache = null;

export const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const adminEmail = process.env.ADMIN_EMAIL;
    const adminPassword = process.env.ADMIN_PASSWORD;

    if (email !== adminEmail) {
      return res.status(400).json({
        message: "Credenciales inválidas",
        error: "Usuario o correo no encontrado",
      });
    }

    if (!hashedPasswordCache) {
      hashedPasswordCache = await hash(adminPassword);
    }

    const validPassword = await verify(hashedPasswordCache, password);
    if (!validPassword) {
      return res.status(400).json({
        message: "Credenciales inválidas",
        error: "Contraseña incorrecta",
      });
    }

    const token = await generateJWT("admin");

    return res.status(200).json({
      message: "Login exitoso",
      userDetails: {
        user: "admin",
        token,
        email: adminEmail,
      },
    });
  } catch (err) {
    return res.status(500).json({
      message: "Error interno en login",
      error: err.message,
    });
  }
};
