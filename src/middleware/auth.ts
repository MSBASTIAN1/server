import { NextFunction, Response, Request } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env";
import { pool } from "../db/pool";

export interface AuthRequest extends Request {
  user?: { id: number; email: string };
}

export function requireAuth(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  const h = req.headers.authorization;
  if (!h?.startsWith("Bearer "))
    return res.status(401).json({ message: "No autorizado" });
  try {
    const token = h.split(" ")[1];
    const decoded = jwt.verify(token, env.JWT_ACCESS_SECRET) as any;
    req.user = { id: decoded.sub, email: decoded.email };
    next();
  } catch {
    return res.status(401).json({ message: "Token inválido" });
  }
}

export function requireRoles(roles: string[]) {
  return async (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) return res.status(401).json({ message: "No autorizado" });
    const { rows } = await pool.query(
      `SELECT r.name FROM roles r
        JOIN user_roles ur ON ur.role_id=r.id
        WHERE ur.user_id=$1`,
      [req.user.id]
    );
    const userRoles = new Set(rows.map((r) => r.name));
    if (!roles.some((r) => userRoles.has(r)))
      return res.status(403).json({ message: "Rol insuficiente" });
    next();
  };
}

export function requirePermissions(perms: string[]) {
  return async (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) return res.status(401).json({ message: "No autorizado" });
    const { rows } = await pool.query(
      `SELECT p.name FROM permissions p
        JOIN role_permissions rp ON rp.permission_id=p.id
        JOIN roles r ON r.id=rp.role_id
        JOIN user_roles ur ON ur.role_id=r.id
        WHERE ur.user_id=$1`,
      [req.user.id]
    );
    const have = new Set(rows.map((r) => r.name));
    if (!perms.every((p) => have.has(p)))
      return res.status(403).json({ message: "Permisos insuficientes" });
    next();
  };
}
