import mongoose from "mongoose";

const campaignSchema = new mongoose.Schema(
  {
    campaignCode: {
      type: String,
      unique: true,
    },

    title: {
      type: String,
      required: true,
    },

    slug: {
      type: String,
      required: true,
    },

    shortDescription: String,

    description: String,

    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
    },

    coverImage: String,

    gallery: [String],

    documents: [String],

    location: String,

    goalAmount: Number,

    raisedAmount: {
      type: Number,
      default: 0,
    },

    donorCount: {
      type: Number,
      default: 0,
    },

    beneficiaryName: String,

    beneficiaryRelation: String,

    organizerName: String,

    organizerPhone: String,

    organizerEmail: String,

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    status: {
      type: String,
      enum: [
        "DRAFT",
        "PENDING",
        "APPROVED",
        "REJECTED",
        "LIVE",
        "PAUSED",
        "COMPLETED",
      ],

      default: "DRAFT",
    },

    rejectionReason: String,

    isFeatured: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

export const Campaign = mongoose.model("Campaign", campaignSchema);
