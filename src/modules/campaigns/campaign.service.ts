import { Campaign } from "./campaign.model";

const createSlug = (text: string) => {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s]/g, "")
    .replace(/\s+/g, "-");
};

const generateCampaignCode = () => {
  const random = Math.floor(100000 + Math.random() * 900000);

  return `MYS${random}`;
};

export const createCampaignService = async (payload: any, userId: string) => {
  const campaignCode = generateCampaignCode();

  const slug = createSlug(payload.title);

  const campaign = await Campaign.create({
    ...payload,
    campaignCode,
    slug,
    createdBy: userId,
  });

  return campaign;
};

export const getCampaignsService = async (query: any) => {
  const {
    page = 1,
    limit = 12,
    search = "",
    category,
    sort = "latest",
  } = query;

  const filter: any = {
    status: "LIVE",
  };

  if (search) {
    filter.$or = [
      {
        title: {
          $regex: search,
          $options: "i",
        },
      },
      {
        description: {
          $regex: search,
          $options: "i",
        },
      },
    ];
  }

  if (category) {
    filter.category = category;
  }

  let sortOption: any = {
    createdAt: -1,
  };

  if (sort === "raised") {
    sortOption = {
      raisedAmount: -1,
    };
  }

  if (sort === "goal") {
    sortOption = {
      goalAmount: -1,
    };
  }

  const campaigns = await Campaign.find(filter)
    .populate("category")
    .sort(sortOption)
    .skip((Number(page) - 1) * Number(limit))
    .limit(Number(limit));

  const total = await Campaign.countDocuments(filter);

  return {
    campaigns,
    pagination: {
      page: Number(page),
      limit: Number(limit),
      total,
      totalPages: Math.ceil(total / Number(limit)),
    },
  };
};

export const getCampaignByCodeService = async (campaignCode: string) => {
  return Campaign.findOne({
    campaignCode,
  })
    .populate("category")
    .populate("createdBy", "name email avatar");
};

export const getMyCampaignsService = async (userId: string) => {
  return Campaign.find({
    createdBy: userId,
  })
    .populate("category")
    .sort({
      createdAt: -1,
    });
};

export const updateCampaignService = async (id: string, payload: any) => {
  return Campaign.findByIdAndUpdate(id, payload, {
    new: true,
  });
};

export const deleteCampaignService = async (id: string) => {
  return Campaign.findByIdAndDelete(id);
};

export const submitCampaignService = async (id: string) => {
  return Campaign.findByIdAndUpdate(
    id,
    {
      status: "PENDING",
    },
    {
      new: true,
    },
  );
};

export const approveCampaignService = async (id: string) => {
  return Campaign.findByIdAndUpdate(
    id,
    {
      status: "APPROVED",
    },
    {
      new: true,
    },
  );
};

export const rejectCampaignService = async (id: string, reason: string) => {
  return Campaign.findByIdAndUpdate(
    id,
    {
      status: "REJECTED",
      rejectionReason: reason,
    },
    {
      new: true,
    },
  );
};

export const launchCampaignService = async (id: string) => {
  return Campaign.findByIdAndUpdate(
    id,
    {
      status: "LIVE",
    },
    {
      new: true,
    },
  );
};

export const pauseCampaignService = async (id: string) => {
  return Campaign.findByIdAndUpdate(
    id,
    {
      status: "PAUSED",
    },
    {
      new: true,
    },
  );
};

export const featureCampaignService = async (id: string) => {
  return Campaign.findByIdAndUpdate(
    id,
    {
      isFeatured: true,
    },
    {
      new: true,
    },
  );
};

export const getFeaturedCampaignsService = async () => {
  return Campaign.find({
    isFeatured: true,
    status: "LIVE",
  })
    .populate("category")
    .limit(6);
};
