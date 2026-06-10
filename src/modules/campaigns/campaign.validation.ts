import { z } from "zod";

export const createCampaignSchema = z.object({
  title: z.string().min(5),

  description: z.string().min(20),

  goalAmount: z.number(),

  category: z.string(),

  beneficiaryName: z.string(),

  beneficiaryRelation: z.string(),

  organizerName: z.string(),

  organizerPhone: z.string(),

  organizerEmail: z.email(),
});
