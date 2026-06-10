import { Request, Response } from "express";

import { createOrder } from "./razorpay.service";

import {
  createTransaction,
  verifySignature,
  getMyTransactions,
} from "./transaction.service";

import { generateReceiptNumber } from "./receipt.service";

import { sendDonationEmail } from "./email.service";

import { Donation } from "../donations/donation.model";
import { Campaign } from "../campaigns/campaign.model";

export const createOrderController = async (req: Request, res: Response) => {
  const amount = Number(req.body.amount);

  const order = await createOrder(amount);

  return res.json({
    success: true,
    data: order,
  });
};

export const verifyPaymentController = async (req: Request, res: Response) => {
  const {
    donationId,
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
  } = req.body;

  const valid = verifySignature(
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
  );

  if (!valid) {
    return res.status(400).json({
      success: false,
      message: "Payment verification failed",
    });
  }

  const donation = await Donation.findById(donationId);

  if (!donation) {
    return res.status(404).json({
      success: false,
      message: "Donation not found",
    });
  }

  const campaign = await Campaign.findById(donation.campaign);

  if (!campaign) {
    return res.status(404).json({
      success: false,
      message: "Campaign not found",
    });
  }

  donation.paymentStatus = "SUCCESS";

  await donation.save();

  campaign.raisedAmount += donation.amount;

  campaign.donorCount += 1;

  await campaign.save();

  const receiptNumber = generateReceiptNumber();

  const transaction = await createTransaction({
    donation: donation._id,

    campaign: campaign._id,

    user: donation.donor,

    amount: donation.amount,

    receiptNumber,

    razorpayOrderId: razorpay_order_id,

    razorpayPaymentId: razorpay_payment_id,

    razorpaySignature: razorpay_signature,

    status: "SUCCESS",
  });

  await sendDonationEmail({
    email: donation.donorEmail,

    donorName: donation.donorName,

    campaignTitle: campaign.title,

    amount: donation.amount,

    receiptNumber,
  });

  return res.json({
    success: true,
    message: "Payment verified",

    data: transaction,
  });
};

export const myTransactions = async (req: Request, res: Response) => {
  const transactions = await getMyTransactions(req.user.id);

  return res.json({
    success: true,
    data: transactions,
  });
};
