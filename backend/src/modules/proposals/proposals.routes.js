import { Router } from "express";
import { authenticate, authorize } from "../../middlewares/auth.js";
import { validate } from "../../middlewares/validate.js";
import { uploader } from "../../middlewares/upload.js";
import * as controller from "./proposals.controller.js";
import { createProposalBody, idParam, reviewProposalBody } from "./proposals.schemas.js";

const router = Router();
const document = uploader("proposals", "document").single("document");

router.use(authenticate);

router.get("/", controller.list);
router.post("/", authorize("STUDENT"), document, validate({ body: createProposalBody }), controller.create);
router.patch(
  "/:id/review",
  authorize("SUPERVISOR", "ADMIN"),
  validate({ params: idParam, body: reviewProposalBody }),
  controller.review,
);

export default router;
