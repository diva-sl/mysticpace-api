import { Request, Response } from "express";

import {
  createCommentService,
  getCampaignCommentsService,
  updateCommentService,
  deleteCommentService,
  getCommentByIdService,
} from "./comment.service";

export const createComment = async (req: Request, res: Response) => {
  const comment = await createCommentService(req.body, req.user.id);

  return res.status(201).json({
    success: true,
    data: comment,
  });
};

export const getCampaignComments = async (req: Request, res: Response) => {
  const campaignId = Array.isArray(req.params.campaignId)
    ? req.params.campaignId[0]
    : req.params.campaignId;

  if (!campaignId) {
    return res.status(400).json({
      success: false,
      message: "Campaign Id required",
    });
  }

  const comments = await getCampaignCommentsService(campaignId);

  return res.json({
    success: true,
    data: comments,
  });
};

export const updateComment = async (req: Request, res: Response) => {
  const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

  if (!id) {
    return res.status(400).json({
      success: false,
      message: "Comment id required",
    });
  }

  const existing = await getCommentByIdService(id);

  if (!existing) {
    return res.status(404).json({
      success: false,
      message: "Comment not found",
    });
  }

  if (existing.user.toString() !== req.user.id && req.user.role !== "ADMIN") {
    return res.status(403).json({
      success: false,
      message: "Access denied",
    });
  }

  const comment = await updateCommentService(id, req.body.comment);

  return res.json({
    success: true,
    data: comment,
  });
};

export const deleteComment = async (req: Request, res: Response) => {
  const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

  if (!id) {
    return res.status(400).json({
      success: false,
      message: "Comment id required",
    });
  }

  const existing = await getCommentByIdService(id);

  if (!existing) {
    return res.status(404).json({
      success: false,
      message: "Comment not found",
    });
  }

  if (existing.user.toString() !== req.user.id && req.user.role !== "ADMIN") {
    return res.status(403).json({
      success: false,
      message: "Access denied",
    });
  }

  await deleteCommentService(id);

  return res.json({
    success: true,
    message: "Comment deleted successfully",
  });
};
