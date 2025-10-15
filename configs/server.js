"use strict";

import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { dbConnection } from "./mongo.js";
import apiLimiter from "../src/middlewares/validate-limiter.js";
import authRoutes from "../src/auth/auth.routes.js";
import userRoutes from "../src/user/user.routes.js"
import actividadRoutes from "../src/actividad/actividad.routes.js"
import asistenciaRoutes from "../src/asistencia/asistencia.routes.js"

const app = express();

const middlewares = (app) => {
  app.use(express.urlencoded({ extended: false }));
  app.use(express.json());
  app.use(cors());
  app.use(helmet());
  app.use(morgan("dev"));
  app.use(apiLimiter);
};

const routes = (app) => {
  app.use("/asistencia-santamarta/v1/auth", authRoutes);
  app.use("/asistencia-santamarta/v1/user", userRoutes);
  app.use("/asistencia-santamarta/v1/actividad", actividadRoutes);
  app.use("/asistencia-santamarta/v1/asistencia", asistenciaRoutes);
};

const conectarDB = async () => {
  try {
    await dbConnection();
  } catch (err) {
    console.log(`Database connection failed: ${err}`);
    process.exit(1);
  }
};

export const initServer = async () => {
  try {
    middlewares(app);
    await conectarDB(); 
    routes(app);

    const port = process.env.PORT || 3000;

    const server = app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });

    return server; 
  } catch (err) {
    console.log(`Server init failed: `, err);
  }
};
