import Razorpay from "razorpay";

export const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID!,

  key_secret: process.env.RAZORPAY_KEY_SECRET!,
});

export const createOrder = async (amount: number) => {
  return razorpay.orders.create({
    amount: amount * 100,

    currency: "INR",
  });
};
