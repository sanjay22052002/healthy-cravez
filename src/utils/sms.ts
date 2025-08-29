import twilio from 'twilio';
import dotenv from 'dotenv';

dotenv.config();

const accountSid = process.env.TWILIO_ACCOUNT_SID!;
const authToken = process.env.TWILIO_AUTH_TOKEN!;
const fromNumber = process.env.TWILIO_PHONE_NUMBER!;

const client = twilio(accountSid, authToken);

const sendOtpSMS = async (mobile: string, otp: string, hashkey?: string) => {
  try {
    let smsBody = `Your Helthy Cravez Verification Code is : ${otp}`;
    if (hashkey) {
      smsBody += `\nMessege Id : ${hashkey}`;
    }
    const message = await client.messages.create({
      body: smsBody,
      from: fromNumber,
      to: mobile.startsWith('+') ? mobile : `+91${mobile}`,
    });

    console.log(`✅ SMS sent to ${mobile} | SID: ${message.sid}`);
  } catch (error) {
    console.error('❌ SMS sending failed:', error);
    throw new Error('SMS sending failed');
  }
};

export default sendOtpSMS;
