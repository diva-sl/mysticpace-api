import { z } from "zod";

export const createDonationSchema = z.object({
  campaignId: z.string(),

  amount: z.number().min(1),

  donorName: z.string(),

  donorEmail: z.string().email(),

  message: z.string().optional(),

  isAnonymous: z.boolean().optional(),
});
