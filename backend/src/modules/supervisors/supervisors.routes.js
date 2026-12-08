import { Router } from "express";
import { authenticate, authorize } from "../../middlewares/auth.js";
import { validate } from "../../middlewares/validate.js";
import * as controller from "./supervisors.controller.js";
import { idParam, listForAdminQuery, rejectBody } from "./supervisors.schemas.js";

const router = Router();
router.use(authenticate);

router.get("/", controller.listApproved);

// FYP office (admin) reviews supervisor registrations
router.get("/registrations", authorize("ADMIN"), validate({ query: listForAdminQuery }), controller.listForAdmin);
router.patch("/:id/approve", authorize("ADMIN"), validate({ params: idParam }), controller.approve);
router.patch("/:id/reject", authorize("ADMIN"), validate({ params: idParam, body: rejectBody }), controller.reject);

export default router;
