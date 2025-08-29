import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.MAIL_ID,
    pass: process.env.MAIL_PASS,
  },
});

const sendOtpEmail = async (to: string, otp: string) => {
  try {
    const info = await transporter.sendMail({
      from: `"OTP Login" <${process.env.MAIL_ID}>`,
      to,
      subject: 'Your OTP Code',
      text: `Your OTP is: ${otp}`,
      html: `<p>Your OTP is: <b>${otp}</b></p>`,
    });

    console.log(`✅ Email sent to ${to} | MessageId: ${info.messageId}`);
  } catch (err) {
    console.error('❌ Error sending email:', err);
    throw err;
  }
};

export default sendOtpEmail;
