import { Request, Response } from "express";

import {
  createUpdateService,
  getCampaignUpdatesService,
  updateCampaignUpdateService,
  deleteCampaignUpdateService,
  getUpdateByIdService,
} from "./update.service";

export const createUpdate = async (req: Request, res: Response) => {
  const update = await createUpdateService(req.body, req.user.id);

  return res.status(201).json({
    success: true,
    data: update,
  });
};

export const getCampaignUpdates = async (req: Request, res: Response) => {
  const campaignId = Array.isArray(req.params.campaignId)
    ? req.params.campaignId[0]
    : req.params.campaignId;

  if (!campaignId) {
    return res.status(400).json({
      success: false,
      message: "Campaign Id required",
    });
  }

  const updates = await getCampaignUpdatesService(campaignId);

  return res.json({
    success: true,
    data: updates,
  });
};

export const updateCampaignUpdate = async (req: Request, res: Response) => {
  const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

  if (!id) {
    return res.status(400).json({
      success: false,
      message: "Update Id required",
    });
  }

  const existing = await getUpdateByIdService(id);

  if (!existing) {
    return res.status(404).json({
      success: false,
      message: "Update not found",
    });
  }

  if (existing.user.toString() !== req.user.id && req.user.role !== "ADMIN") {
    return res.status(403).json({
      success: false,
      message: "Access denied",
    });
  }

  const update = await updateCampaignUpdateService(id, req.body);

  return res.json({
    success: true,
    data: update,
  });
};

export const deleteCampaignUpdate = async (req: Request, res: Response) => {
  const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

  if (!id) {
    return res.status(400).json({
      success: false,
      message: "Update Id required",
    });
  }

  const existing = await getUpdateByIdService(id);

  if (!existing) {
    return res.status(404).json({
      success: false,
      message: "Update not found",
    });
  }

  if (existing.user.toString() !== req.user.id && req.user.role !== "ADMIN") {
    return res.status(403).json({
      success: false,
      message: "Access denied",
    });
  }

  await deleteCampaignUpdateService(id);

  return res.json({
    success: true,
    message: "Update deleted successfully",
  });
};
