import { z } from "zod";

export const createUpdateSchema = z.object({
  campaignId: z.string(),

  title: z.string().min(3).max(200),

  content: z.string().min(10),
});

export const updateUpdateSchema = z.object({
  title: z.string().min(3).max(200),

  content: z.string().min(10),
});
