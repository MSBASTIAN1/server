import { Router } from "express";
import { validate } from "../../middleware/validate";
import { asyncHandler } from "../../utils/asyncHandler";
import {
  requireAuth,
  requirePermissions,
  requireRoles,
} from "../../middleware/auth";
import {
  assignPermission,
  assignRole,
  createPermission,
  createRole,
  deletePermission,
  deleteRole,
  listPermissions,
  listRoles,
  updatePermission,
  updateRole,
} from "./rbac.controller";

export const rbacRouter = Router();

rbacRouter.use(requireAuth, requireRoles(["admin"]));

rbacRouter.get("/roles", asyncHandler(listRoles));
rbacRouter.post(
  "/roles",
  requirePermissions(["roles.create"]),
  asyncHandler(createRole)
);
rbacRouter.put(
  "/roles/:id",
  requirePermissions(["roles.update"]),
  asyncHandler(updateRole)
);
rbacRouter.delete(
  "/roles/:id",
  requirePermissions(["roles.delete"]),
  asyncHandler(deleteRole)
);

rbacRouter.get("/permissions", asyncHandler(listPermissions));
rbacRouter.post(
  "/permissions",
  requirePermissions(["permissions.create"]),
  asyncHandler(createPermission)
);
rbacRouter.put(
  "/permissions/:id",
  requirePermissions(["permissions.update"]),
  asyncHandler(updatePermission)
);
rbacRouter.delete(
  "/permissions/:id",
  requirePermissions(["permissions.delete"]),
  asyncHandler(deletePermission)
);

rbacRouter.post(
  "/assign/role",
  requirePermissions(["roles.update"]),
  asyncHandler(assignRole)
);
rbacRouter.post(
  "/assign/permission",
  requirePermissions(["permissions.update"]),
  asyncHandler(assignPermission)
);
