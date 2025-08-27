import { pool } from "../../db/pool";

export const RbacRepo = {
  listRoles: () =>
    pool.query("SELECT * FROM roles ORDER BY id ASC").then((r) => r.rows),
  createRole: (name: string, description?: string) =>
    pool
      .query("INSERT INTO roles(name,description) VALUES($1,$2) RETURNING *", [
        name,
        description ?? null,
      ])
      .then((r) => r.rows[0]),
  updateRole: (id: number, name: string, description?: string) =>
    pool
      .query(
        "UPDATE roles SET name=$1, description=$2 WHERE id=$3 RETURNING *",
        [name, description ?? null, id]
      )
      .then((r) => r.rows[0]),
  deleteRole: (id: number) =>
    pool
      .query("DELETE FROM roles WHERE id=$1", [id])
      .then(() => ({ ok: true })),

  listPerms: () =>
    pool.query("SELECT * FROM permissions ORDER BY id ASC").then((r) => r.rows),
  createPerm: (name: string, description?: string) =>
    pool
      .query(
        "INSERT INTO permissions(name,description) VALUES($1,$2) RETURNING *",
        [name, description ?? null]
      )
      .then((r) => r.rows[0]),
  updatePerm: (id: number, name: string, description?: string) =>
    pool
      .query(
        "UPDATE permissions SET name=$1, description=$2 WHERE id=$3 RETURNING *",
        [name, description ?? null, id]
      )
      .then((r) => r.rows[0]),
  deletePerm: (id: number) =>
    pool
      .query("DELETE FROM permissions WHERE id=$1", [id])
      .then(() => ({ ok: true })),

  assignRole: (userId: number, roleId: number) =>
    pool
      .query(
        "INSERT INTO user_roles(user_id, role_id) VALUES($1,$2) ON CONFLICT DO NOTHING",
        [userId, roleId]
      )
      .then(() => ({ ok: true })),
  assignPermission: (roleId: number, permissionId: number) =>
    pool
      .query(
        "INSERT INTO role_permissions(role_id, permission_id) VALUES($1,$2) ON CONFLICT DO NOTHING",
        [roleId, permissionId]
      )
      .then(() => ({ ok: true })),
};
