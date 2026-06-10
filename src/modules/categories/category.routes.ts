import { Router } from "express";

import {
  createCategory,
  getCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
} from "./category.controller";

import { protect } from "../../middleware/auth.middleware";
import { authorize } from "../../middleware/role.middleware";
import { validate } from "../../middleware/validate.middleware";

const router = Router();

router.get("/", getCategories);

router.get("/:id", getCategoryById);

router.post(
  "/",
  protect,
  authorize("ADMIN"),
  validate(createCategory),
  createCategory,
);

router.put("/:id", protect, authorize("ADMIN"), updateCategory);

router.delete("/:id", protect, authorize("ADMIN"), deleteCategory);

export default router;
