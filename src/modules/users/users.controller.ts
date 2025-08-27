import { Request, Response } from "express";
import { UsersRepo } from "./users.repo";

export const listUsers = async (req: Request, res: Response) => {
  const { limit, offset, q } = req.query as any;
  const data = await UsersRepo.list(
    limit ? Number(limit) : 20,
    offset ? Number(offset) : 0,
    q as string | undefined
  );
  res.json(data);
};

export const getUser = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const user = await UsersRepo.findById(id);
  if (!user) return res.status(404).json({ message: "Usuario no encontrado" });
  res.json(user);
};

export const updateUserAdmin = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const { name, isActive } = req.body as { name?: string; isActive?: boolean };
  const user = await UsersRepo.updateAdmin(id, name, isActive);
  if (!user) return res.status(404).json({ message: "Usuario no encontrado" });
  res.json(user);
};

export const updateSelf = async (req: Request, res: Response) => {
  const me = (req as any).user as { id: number };
  const { name } = req.body as { name?: string };
  const user = await UsersRepo.updateSelf(me.id, name);
  res.json(user);
};
