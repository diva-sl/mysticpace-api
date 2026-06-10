import { z } from "zod";

export const createOrderSchema = z.object({
  campaignId: z.string(),

  donationId: z.string(),

  amount: z.number().min(1),
});

export const verifyPaymentSchema = z.object({
  donationId: z.string(),

  razorpay_order_id: z.string(),

  razorpay_payment_id: z.string(),

  razorpay_signature: z.string(),
});
