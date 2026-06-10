import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",

  auth: {
    user: process.env.EMAIL_USER,

    pass: process.env.EMAIL_PASS,
  },
});

export const sendDonationEmail = async ({
  email,
  donorName,
  campaignTitle,
  amount,
  receiptNumber,
}: any) => {
  await transporter.sendMail({
    from: process.env.EMAIL_USER,

    to: email,

    subject: "Donation Successful",

    html: `
      <h2>Thank You ${donorName}</h2>

      <p>Your donation was received successfully.</p>

      <p><strong>Campaign:</strong> ${campaignTitle}</p>

      <p><strong>Amount:</strong> ₹${amount}</p>

      <p><strong>Receipt:</strong> ${receiptNumber}</p>
      `,
  });
};
