import { z } from "zod";

export const listUsersSchema = z.object({
  query: z.object({
    limit: z.coerce.number().int().min(1).max(100).optional(),
    offset: z.coerce.number().int().min(0).optional(),
    q: z.string().optional(),
  }),
});

export const updateAdminSchema = z.object({
  params: z.object({ id: z.coerce.number().int().min(1) }),
  body: z.object({
    name: z.string().min(1).max(120).optional(),
    isActive: z.boolean().optional(),
  }),
});

export const updateSelfSchema = z.object({
  body: z.object({
    name: z.string().min(1).max(120).optional(),
  }),
});
