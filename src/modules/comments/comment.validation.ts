import { z } from "zod";

export const createCommentSchema = z.object({
  campaignId: z.string(),

  comment: z.string().min(1).max(1000),
});

export const updateCommentSchema = z.object({
  comment: z.string().min(1).max(1000),
});
