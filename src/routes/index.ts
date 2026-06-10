import { Router } from "express";

import authRoutes from "../modules/auth/auth.routes";
import userRoutes from "../modules/users/user.routes";
import dashboardRoutes from "../modules/dashboard/dashboard.routes";
import campaignRoutes from "../modules/campaigns/campaign.routes";
import categoryRoutes from "../modules/categories/category.routes";
import commentRoutes from "../modules/comments/comment.routes";
import updateRoutes from "../modules/campaign-updates/update.routes";

const router = Router();

router.use("/auth", authRoutes);

router.use("/users", userRoutes);

router.use("/dashboard", dashboardRoutes);
router.use("/campaigns", campaignRoutes);

router.use("/categories", categoryRoutes);

router.use("/comments", commentRoutes);

router.use("/updates", updateRoutes);

export default router;
