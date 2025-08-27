import express from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";
import { env } from "./config/env";
import { errorHandler } from "./middleware/error";
import { authRouter } from "./modules/auth/auth.routes";
import { rbacRouter } from "./modules/rbac/rbac.routes";
import { requireAuth } from "./middleware/auth";
import { usersRouter } from "./modules/users/users.routes";

export const app = express();
app.use(helmet());
app.use(cors({ origin: env.CORS_ORIGIN, credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.get("/health", (_req, res) => res.json({ ok: true }));
app.use("/auth", authRouter);
app.use("/admin", rbacRouter);
app.get("/profile", requireAuth, (req, res) =>
  res.json({ message: "Bienvenido" })
);
app.use(errorHandler);
app.use("/users", usersRouter);
