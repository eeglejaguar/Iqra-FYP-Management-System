import { z } from "zod";

export const idParam = z.object({ id: z.coerce.number().int().positive() });

export const createProposalBody = z.object({
  title: z.string().trim().min(5, "Project title is too short").max(200),
  supervisorId: z.coerce.number({ message: "Select a supervisor" }).int().positive("Select a supervisor"),
  domain: z.preprocess((v) => (v === "" ? undefined : v), z.string().trim().max(60).optional()),
  abstract: z.string().trim().min(30, "Abstract should be at least 30 characters").max(5000),
});

export const reviewProposalBody = z.object({
  status: z.enum(["APPROVED", "REVISION_REQUIRED", "REJECTED"]),
  feedback: z.preprocess((v) => (v === "" ? undefined : v), z.string().trim().max(2000).optional()),
});
