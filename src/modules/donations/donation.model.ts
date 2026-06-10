import mongoose from "mongoose";

const donationSchema = new mongoose.Schema(
  {
    campaign: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Campaign",
      required: true,
    },

    donor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    donorName: {
      type: String,
      required: true,
    },

    donorEmail: String,

    amount: {
      type: Number,
      required: true,
    },

    message: String,

    isAnonymous: {
      type: Boolean,
      default: false,
    },

    paymentStatus: {
      type: String,
      enum: ["PENDING", "SUCCESS", "FAILED"],
      default: "PENDING",
    },

    paymentMethod: {
      type: String,
      default: "RAZORPAY",
    },

    transactionId: String,
  },
  {
    timestamps: true,
  },
);

export const Donation = mongoose.model("Donation", donationSchema);
