import { Router } from "express";

import {
  createUpdate,
  getCampaignUpdates,
  updateCampaignUpdate,
  deleteCampaignUpdate,
} from "./update.controller";

import { protect } from "../../middleware/auth.middleware";

import { validate } from "../../middleware/validate.middleware";

import { createUpdateSchema, updateUpdateSchema } from "./update.validation";

const router = Router();

router.get("/campaign/:campaignId", getCampaignUpdates);

router.post("/", protect, validate(createUpdateSchema), createUpdate);

router.put("/:id", protect, validate(updateUpdateSchema), updateCampaignUpdate);

router.delete("/:id", protect, deleteCampaignUpdate);

export default router;
