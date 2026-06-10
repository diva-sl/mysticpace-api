import { User } from "../users/user.model";

export const dashboardSummary = async (userId: string) => {
  const user = await User.findById(userId);

  return {
    user,
    stats: {
      campaignCount: 0,
      donationCount: 0,
      totalDonated: 0,
    },
  };
};
