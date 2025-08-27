import { pool } from "../../db/pool";

export type UserRow = {
  id: number;
  email: string;
  name: string | null;
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
};

export const UsersRepo = {
  findById: async (id: number) => {
    const { rows } = await pool.query<UserRow>(
      `SELECT id, email, name, is_active, created_at, updated_at
       FROM users WHERE id=$1`,
      [id]
    );
    return rows[0] ?? null;
  },

  list: async (limit = 20, offset = 0, q?: string) => {
    if (q?.trim()) {
      const like = `%${q.trim()}%`;
      const { rows } = await pool.query<UserRow>(
        `SELECT id, email, name, is_active, created_at, updated_at
         FROM users
         WHERE email ILIKE $1 OR COALESCE(name,'') ILIKE $1
         ORDER BY id ASC
         LIMIT $2 OFFSET $3`,
        [like, limit, offset]
      );
      return rows;
    }
    const { rows } = await pool.query<UserRow>(
      `SELECT id, email, name, is_active, created_at, updated_at
       FROM users
       ORDER BY id ASC
       LIMIT $1 OFFSET $2`,
      [limit, offset]
    );
    return rows;
  },

  updateAdmin: async (id: number, name?: string | null, isActive?: boolean) => {
    const { rows } = await pool.query<UserRow>(
      `UPDATE users
       SET name = COALESCE($2, name),
           is_active = COALESCE($3, is_active),
           updated_at = NOW()
       WHERE id=$1
       RETURNING id, email, name, is_active, created_at, updated_at`,
      [id, name ?? null, typeof isActive === "boolean" ? isActive : null]
    );
    return rows[0] ?? null;
  },

  updateSelf: async (id: number, name?: string | null) => {
    const { rows } = await pool.query<UserRow>(
      `UPDATE users SET name = COALESCE($2, name), updated_at = NOW()
       WHERE id=$1
       RETURNING id, email, name, is_active, created_at, updated_at`,
      [id, name ?? null]
    );
    return rows[0] ?? null;
  },
};
