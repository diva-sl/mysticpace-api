import { Router } from "express";

import { protect } from "../../middleware/auth.middleware";

import { getDashboard } from "./dashboard.controller";

const router = Router();

router.get("/summary", protect, getDashboard);

export default router;
