import { Router } from "express";
import { authenticate } from "../../middlewares/auth.js";
import { validate } from "../../middlewares/validate.js";
import { uploader } from "../../middlewares/upload.js";
import * as controller from "./auth.controller.js";
import { loginSchema, registerStudentSchema, registerSupervisorSchema } from "./auth.schemas.js";

const router = Router();
const avatar = uploader("avatars", "avatar").single("avatar");

// Registration is multipart/form-data so a profile picture can be attached.
router.post("/register/student", avatar, validate({ body: registerStudentSchema }), controller.registerStudent);
router.post("/register/supervisor", avatar, validate({ body: registerSupervisorSchema }), controller.registerSupervisor);
router.post("/login", validate({ body: loginSchema }), controller.login);
router.get("/me", authenticate, controller.me);

export default router;
