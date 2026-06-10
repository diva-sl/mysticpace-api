import { Comment } from "./comment.model";

export const createCommentService = async (
  payload: {
    campaignId: string;
    comment: string;
  },
  userId: string,
) => {
  return Comment.create({
    campaign: payload.campaignId,

    user: userId,

    comment: payload.comment,
  });
};

export const getCampaignCommentsService = async (campaignId: string) => {
  return Comment.find({
    campaign: campaignId,
  })
    .populate("user", "name avatar")
    .sort({
      createdAt: -1,
    });
};

export const updateCommentService = async (id: string, comment: string) => {
  return Comment.findByIdAndUpdate(
    id,
    {
      comment,
      isEdited: true,
    },
    {
      new: true,
    },
  );
};

export const deleteCommentService = async (id: string) => {
  return Comment.findByIdAndDelete(id);
};

export const getCommentByIdService = async (id: string) => {
  return Comment.findById(id);
};
