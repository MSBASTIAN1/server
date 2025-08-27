import { Request, Response } from "express";
import { RbacRepo } from "./rbac.repo";

export const listRoles = async (_req: Request, res: Response) =>
  res.json(await RbacRepo.listRoles());
export const createRole = async (req: Request, res: Response) =>
  res
    .status(201)
    .json(await RbacRepo.createRole(req.body.name, req.body.description));
export const updateRole = async (req: Request, res: Response) =>
  res.json(
    await RbacRepo.updateRole(
      Number(req.params.id),
      req.body.name,
      req.body.description
    )
  );
export const deleteRole = async (req: Request, res: Response) =>
  res.json(await RbacRepo.deleteRole(Number(req.params.id)));

export const listPermissions = async (_req: Request, res: Response) =>
  res.json(await RbacRepo.listPerms());
export const createPermission = async (req: Request, res: Response) =>
  res
    .status(201)
    .json(await RbacRepo.createPerm(req.body.name, req.body.description));
export const updatePermission = async (req: Request, res: Response) =>
  res.json(
    await RbacRepo.updatePerm(
      Number(req.params.id),
      req.body.name,
      req.body.description
    )
  );
export const deletePermission = async (req: Request, res: Response) =>
  res.json(await RbacRepo.deletePerm(Number(req.params.id)));

export const assignRole = async (req: Request, res: Response) =>
  res.json(await RbacRepo.assignRole(req.body.userId, req.body.roleId));
export const assignPermission = async (req: Request, res: Response) =>
  res.json(
    await RbacRepo.assignPermission(req.body.roleId, req.body.permissionId)
  );
