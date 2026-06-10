import { Request, Response } from "express";

import {
  createCampaignService,
  getCampaignsService,
  getCampaignByCodeService,
  getMyCampaignsService,
  updateCampaignService,
  deleteCampaignService,
  submitCampaignService,
  approveCampaignService,
  rejectCampaignService,
  launchCampaignService,
  pauseCampaignService,
  featureCampaignService,
  getFeaturedCampaignsService,
} from "./campaign.service";

export const createCampaign = async (req: Request, res: Response) => {
  const campaign = await createCampaignService(req.body, req.user.id);

  res.status(201).json({
    success: true,
    data: campaign,
  });
};

export const getCampaigns = async (req: Request, res: Response) => {
  const campaigns = await getCampaignsService(req.query);

  res.status(200).json({
    success: true,
    data: campaigns,
  });
};

export const getCampaignByCode = async (req: Request, res: Response) => {
  const code = Array.isArray(req.params.code)
    ? req.params.code[0]
    : req.params.code;

  if (!code) {
    return res.status(400).json({
      success: false,
      message: "Campaign code is required",
    });
  }

  const campaign = await getCampaignByCodeService(code);

  res.status(200).json({
    success: true,
    data: campaign,
  });
};

export const getMyCampaigns = async (req: Request, res: Response) => {
  const campaigns = await getMyCampaignsService(req.user.id);

  res.status(200).json({
    success: true,
    data: campaigns,
  });
};

export const updateCampaign = async (req: Request, res: Response) => {
  const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

  if (!id) {
    return res.status(400).json({
      success: false,
      message: "Campaign id is required",
    });
  }

  const campaign = await updateCampaignService(id, req.body);

  res.status(200).json({
    success: true,
    data: campaign,
  });
};

export const deleteCampaign = async (req: Request, res: Response) => {
  const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

  if (!id) {
    return res.status(400).json({
      success: false,
      message: "Campaign id is required",
    });
  }

  await deleteCampaignService(id);

  res.status(200).json({
    success: true,
    message: "Campaign deleted successfully",
  });
};

export const submitCampaign = async (req: Request, res: Response) => {
  const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

  if (!id) {
    return res.status(400).json({
      success: false,
      message: "Campaign id is required",
    });
  }

  const campaign = await submitCampaignService(id);

  res.status(200).json({
    success: true,
    data: campaign,
  });
};

export const approveCampaign = async (req: Request, res: Response) => {
  const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

  if (!id) {
    return res.status(400).json({
      success: false,
      message: "Campaign id is required",
    });
  }

  const campaign = await approveCampaignService(id);

  res.status(200).json({
    success: true,
    data: campaign,
  });
};

export const rejectCampaign = async (req: Request, res: Response) => {
  const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

  if (!id) {
    return res.status(400).json({
      success: false,
      message: "Campaign id is required",
    });
  }

  const campaign = await rejectCampaignService(id, req.body.reason);

  res.status(200).json({
    success: true,
    data: campaign,
  });
};

export const launchCampaign = async (req: Request, res: Response) => {
  const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

  if (!id) {
    return res.status(400).json({
      success: false,
      message: "Campaign id is required",
    });
  }

  const campaign = await launchCampaignService(id);

  res.status(200).json({
    success: true,
    data: campaign,
  });
};

export const pauseCampaign = async (req: Request, res: Response) => {
  const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

  if (!id) {
    return res.status(400).json({
      success: false,
      message: "Campaign id is required",
    });
  }

  const campaign = await pauseCampaignService(id);

  res.status(200).json({
    success: true,
    data: campaign,
  });
};

export const featureCampaign = async (req: Request, res: Response) => {
  const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

  if (!id) {
    return res.status(400).json({
      success: false,
      message: "Campaign id is required",
    });
  }

  const campaign = await featureCampaignService(id);

  res.status(200).json({
    success: true,
    data: campaign,
  });
};

export const getFeaturedCampaigns = async (req: Request, res: Response) => {
  const campaigns = await getFeaturedCampaignsService();

  res.status(200).json({
    success: true,
    data: campaigns,
  });
};
