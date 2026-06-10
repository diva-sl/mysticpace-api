import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema(
  {
    donation: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Donation",
    },

    campaign: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Campaign",
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    amount: {
      type: Number,
      required: true,
    },

    razorpayOrderId: String,

    razorpayPaymentId: String,

    razorpaySignature: String,

    receiptNumber: String,

    status: {
      type: String,
      enum: ["PENDING", "SUCCESS", "FAILED"],

      default: "PENDING",
    },
  },
  {
    timestamps: true,
  },
);

export const Transaction = mongoose.model("Transaction", transactionSchema);
