import { CampaignUpdate } from "./update.model";

export const createUpdateService = async (payload: any, userId: string) => {
  return CampaignUpdate.create({
    campaign: payload.campaignId,

    user: userId,

    title: payload.title,

    content: payload.content,

    images: payload.images || [],
  });
};

export const getCampaignUpdatesService = async (campaignId: string) => {
  return CampaignUpdate.find({
    campaign: campaignId,

    isPublished: true,
  })
    .populate("user", "name avatar")
    .sort({
      createdAt: -1,
    });
};

export const getUpdateByIdService = async (id: string) => {
  return CampaignUpdate.findById(id);
};

export const updateCampaignUpdateService = async (id: string, payload: any) => {
  return CampaignUpdate.findByIdAndUpdate(id, payload, {
    new: true,
  });
};

export const deleteCampaignUpdateService = async (id: string) => {
  return CampaignUpdate.findByIdAndDelete(id);
};
