import { PrismaClient } from "@prisma/client";
import { env } from "./env.js";

// One shared Prisma client for the whole app.
export const prisma = new PrismaClient({
  log: env.isProduction ? ["error"] : ["warn", "error"],
});
