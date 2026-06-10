import { Router } from "express";
import {
  approveCampaign,
  createCampaign,
  deleteCampaign,
  featureCampaign,
  getCampaignByCode,
  getCampaigns,
  getFeaturedCampaigns,
  getMyCampaigns,
  launchCampaign,
  pauseCampaign,
  rejectCampaign,
  submitCampaign,
  updateCampaign,
} from "./campaign.controller";
import { protect } from "../../middleware/auth.middleware";
import { authorize } from "../../middleware/role.middleware";
import { validate } from "../../middleware/validate.middleware";
import { createCampaignSchema } from "./campaign.validation";

const router = Router();

router.get("/", getCampaigns);

router.get("/featured", getFeaturedCampaigns);

router.get("/code/:code", getCampaignByCode);

router.get("/my-campaigns", protect, getMyCampaigns);

router.post("/", protect, validate(createCampaignSchema), createCampaign);

router.put("/:id", protect, updateCampaign);

router.delete("/:id", protect, deleteCampaign);

router.post("/:id/submit", protect, submitCampaign);

router.put("/:id/approve", protect, authorize("ADMIN"), approveCampaign);

router.put("/:id/reject", protect, authorize("ADMIN"), rejectCampaign);

router.put("/:id/launch", protect, authorize("ADMIN"), launchCampaign);

router.put("/:id/pause", protect, authorize("ADMIN"), pauseCampaign);

router.put("/:id/feature", protect, authorize("ADMIN"), featureCampaign);

export default router;
