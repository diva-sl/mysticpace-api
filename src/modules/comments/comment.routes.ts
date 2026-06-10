import { Router } from "express";

import {
  createComment,
  getCampaignComments,
  updateComment,
  deleteComment,
} from "./comment.controller";

import { protect } from "../../middleware/auth.middleware";
import { validate } from "../../middleware/validate.middleware";

import { createCommentSchema, updateCommentSchema } from "./comment.validation";

const router = Router();

router.get("/campaign/:campaignId", getCampaignComments);

router.post("/", protect, validate(createCommentSchema), createComment);

router.put("/:id", protect, validate(updateCommentSchema), updateComment);

router.delete("/:id", protect, deleteComment);

export default router;
