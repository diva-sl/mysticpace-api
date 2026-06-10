import { Donation } from "./donation.model";
import { Campaign } from "../campaigns/campaign.model";

export const createDonationService = async (payload: any, userId?: string) => {
  const donation = await Donation.create({
    campaign: payload.campaignId,

    donor: userId || null,

    donorName: payload.donorName,

    donorEmail: payload.donorEmail,

    amount: payload.amount,

    message: payload.message,

    isAnonymous: payload.isAnonymous,
  });

  return donation;
};

export const getCampaignDonationsService = async (campaignId: string) => {
  return Donation.find({
    campaign: campaignId,

    paymentStatus: "SUCCESS",
  }).sort({
    createdAt: -1,
  });
};

export const getTopDonorsService = async (campaignId: string) => {
  return Donation.find({
    campaign: campaignId,

    paymentStatus: "SUCCESS",

    isAnonymous: false,
  })
    .sort({
      amount: -1,
    })
    .limit(10);
};

export const getMyDonationsService = async (userId: string) => {
  return Donation.find({
    donor: userId,
  })
    .populate("campaign", "title campaignCode slug")
    .sort({
      createdAt: -1,
    });
};
