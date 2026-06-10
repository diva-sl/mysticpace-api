import { Router } from "express";

import {
  createDonation,
  getCampaignDonations,
  getTopDonors,
  getMyDonations,
} from "./donation.controller";

import { protect } from "../../middleware/auth.middleware";

const router = Router();

router.post("/", createDonation);

router.get("/my-donations", protect, getMyDonations);

router.get("/campaign/:campaignId", getCampaignDonations);

router.get("/top-donors/:campaignId", getTopDonors);

export default router;
