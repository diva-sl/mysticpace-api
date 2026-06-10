import { Router } from "express";

import {
  register,
  login,
  me,
  forgotPassword,
  resetPassword,
} from "./auth.controller";

import { protect } from "../../middleware/auth.middleware";

import { validate } from "../../middleware/validate.middleware";

import { registerSchema, loginSchema } from "./auth.validation";

const router = Router();

router.post("/register", validate(registerSchema), register);

router.post("/login", validate(loginSchema), login);

router.get("/me", protect, me);

router.post("/forgot-password", forgotPassword);

router.post("/reset-password", resetPassword);

export default router;
