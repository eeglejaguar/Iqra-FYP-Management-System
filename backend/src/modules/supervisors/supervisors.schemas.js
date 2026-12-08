import { z } from "zod";

export const idParam = z.object({ id: z.coerce.number().int().positive() });

export const listForAdminQuery = z.object({
  status: z.enum(["PENDING", "APPROVED", "REJECTED"]).optional(),
});

export const rejectBody = z.object({
  reason: z.string().trim().min(3, "Please give a reason").max(500),
});
