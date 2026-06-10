import { Request, Response } from "express";

import {
  createDonationService,
  getCampaignDonationsService,
  getTopDonorsService,
  getMyDonationsService,
} from "./donation.service";

export const createDonation = async (req: Request, res: Response) => {
  const donation = await createDonationService(req.body, req.user?.id);

  return res.status(201).json({
    success: true,
    data: donation,
  });
};

export const getCampaignDonations = async (req: Request, res: Response) => {
  const campaignId = Array.isArray(req.params.campaignId)
    ? req.params.campaignId[0]
    : req.params.campaignId;

  if (!campaignId) {
    return res.status(400).json({
      success: false,
      message: "Campaign Id required",
    });
  }

  const donations = await getCampaignDonationsService(campaignId);

  return res.json({
    success: true,
    data: donations,
  });
};

export const getTopDonors = async (req: Request, res: Response) => {
  const campaignId = Array.isArray(req.params.campaignId)
    ? req.params.campaignId[0]
    : req.params.campaignId;

  const donors = await getTopDonorsService(campaignId);

  return res.json({
    success: true,
    data: donors,
  });
};

export const getMyDonations = async (req: Request, res: Response) => {
  const donations = await getMyDonationsService(req.user.id);

  return res.json({
    success: true,
    data: donations,
  });
};
