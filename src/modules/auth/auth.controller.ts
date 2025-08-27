import { Request, Response } from "express";
import { pool } from "../../db/pool";
import bcrypt from "bcryptjs";
import { signAccess, signRefresh, verifyRefresh } from "../../utils/jwt";
import { env } from "../../config/env";

export const register = async (req: Request, res: Response) => {
  const { email, password, name } = req.body as any;
  const exists = await pool.query("SELECT 1 FROM users WHERE email=$1", [
    email,
  ]);
  if (exists.rowCount)
    return res.status(409).json({ message: "Email ya registrado" });
  const hash = await bcrypt.hash(password, 12);
  const { rows } = await pool.query(
    "INSERT INTO users(email, password_hash, name) VALUES($1,$2,$3) RETURNING id,email,name",
    [email, hash, name ?? null]
  );
  // asignar rol user
  await pool.query(
    "INSERT INTO user_roles(user_id, role_id) SELECT $1, id FROM roles WHERE name=$2 ON CONFLICT DO NOTHING",
    [rows[0].id, "user"]
  );
  res.status(201).json(rows[0]);
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body as any;
  const { rows } = await pool.query(
    "SELECT * FROM users WHERE email=$1 AND is_active=TRUE",
    [email]
  );
  const user = rows[0];
  if (!user) return res.status(401).json({ message: "Credenciales inválidas" });
  const ok = await bcrypt.compare(password, user.password_hash);
  if (!ok) return res.status(401).json({ message: "Credenciales inválidas" });
  const access = signAccess({ sub: user.id, email: user.email });
  const refresh = signRefresh({ sub: user.id });
  const decoded: any = verifyRefresh(refresh);
  const expiresAt = new Date(decoded.exp * 1000);
  await pool.query(
    "INSERT INTO refresh_tokens(token,user_id,expires_at) VALUES($1,$2,$3)",
    [refresh, user.id, expiresAt]
  );
  res.cookie("refresh_token", refresh, {
    httpOnly: true,
    secure: env.COOKIE_SECURE,
    sameSite: "lax",
    path: "/",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
  res.json({ accessToken: access });
};

export const refresh = async (req: Request, res: Response) => {
  const token = (req as any).cookies?.["refresh_token"];
  if (!token) return res.status(401).json({ message: "No refresh token" });
  const q = await pool.query(
    "SELECT * FROM refresh_tokens WHERE token=$1 AND is_revoked=FALSE",
    [token]
  );
  if (!q.rowCount) return res.status(401).json({ message: "Refresh inválido" });
  try {
    const payload: any = verifyRefresh(token);
    const u = await pool.query("SELECT id,email FROM users WHERE id=$1", [
      payload.sub,
    ]);
    if (!u.rowCount)
      return res.status(401).json({ message: "Usuario no existe" });
    const access = signAccess({ sub: u.rows[0].id, email: u.rows[0].email });
    return res.json({ accessToken: access });
  } catch {
    return res.status(401).json({ message: "Refresh inválido" });
  }
};

export const logout = async (req: Request, res: Response) => {
  const token = (req as any).cookies?.["refresh_token"];
  if (token)
    await pool
      .query("UPDATE refresh_tokens SET is_revoked=TRUE WHERE token=$1", [
        token,
      ])
      .catch(() => {});
  res.clearCookie("refresh_token", { path: "/" });
  res.json({ ok: true });
};

export const me = async (req: Request, res: Response) => {
  const auth = (req as any).user as { id: number; email: string };
  const roles = await pool.query(
    `SELECT r.name FROM roles r JOIN user_roles ur ON ur.role_id=r.id WHERE ur.user_id=$1`,
    [auth.id]
  );
  res.json({
    id: auth.id,
    email: auth.email,
    roles: roles.rows.map((r) => r.name),
  });
};
