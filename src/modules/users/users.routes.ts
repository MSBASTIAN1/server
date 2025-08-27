import { Router } from "express";
import { validate } from "../../middleware/validate";
import { requireAuth, requireRoles } from "../../middleware/auth";
import {
  listUsers,
  getUser,
  updateSelf,
  updateUserAdmin,
} from "./users.controller";
import {
  listUsersSchema,
  updateAdminSchema,
  updateSelfSchema,
} from "./users.schemas";

export const usersRouter = Router();

// Perfil propio
usersRouter.put("/me", requireAuth, validate(updateSelfSchema), updateSelf);

// Admin: listar, ver, actualizar
usersRouter.get(
  "/",
  requireAuth,
  requireRoles(["admin"]),
  validate(listUsersSchema),
  listUsers
);
usersRouter.get("/:id", requireAuth, requireRoles(["admin"]), getUser);
usersRouter.put(
  "/:id",
  requireAuth,
  requireRoles(["admin"]),
  validate(updateAdminSchema),
  updateUserAdmin
);
