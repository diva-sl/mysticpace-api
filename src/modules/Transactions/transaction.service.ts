import crypto from "crypto";

import { Transaction } from "./transaction.model";

export const verifySignature = (
  orderId: string,
  paymentId: string,
  signature: string,
) => {
  const body = orderId + "|" + paymentId;

  const expectedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
    .update(body)
    .digest("hex");

  return expectedSignature === signature;
};

export const createTransaction = async (payload: any) => {
  return Transaction.create(payload);
};

export const getMyTransactions = async (userId: string) => {
  return Transaction.find({
    user: userId,
  })
    .populate("campaign", "title campaignCode")
    .sort({
      createdAt: -1,
    });
};
