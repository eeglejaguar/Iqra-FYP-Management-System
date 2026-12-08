import { Router } from "express";
import authRoutes from "./modules/auth/auth.routes.js";
import supervisorRoutes from "./modules/supervisors/supervisors.routes.js";
import proposalRoutes from "./modules/proposals/proposals.routes.js";

// API v1 — every feature module mounts its router here.
const router = Router();

router.use("/auth", authRoutes);
router.use("/supervisors", supervisorRoutes);
router.use("/proposals", proposalRoutes);

export default router;
