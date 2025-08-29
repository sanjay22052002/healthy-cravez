import UserLog from '../models/userlog.model';
import sendOtpEmail from '../utils/mailer';
import sendOtpSMS from '../utils/sms';

const generateOtp = (): string => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

export const requestOtp = async (
  contact: { email?: string; countryCode?: string; phoneNumber?: string; hashkey?: string }
) => {
  let { email, countryCode, phoneNumber, hashkey } = contact;

  if (!email && (!countryCode || !phoneNumber)) {
    throw new Error('Email or phone is required');
  }

  email = email?.toLowerCase().trim();
  countryCode = countryCode?.trim();
  phoneNumber = phoneNumber?.replace(/\D/g, '').trim();
  const fullPhone = countryCode && phoneNumber ? `${countryCode}${phoneNumber}` : undefined;

  const query = email ? { email } : { fullPhone };

  const otp = generateOtp();

  await UserLog.findOneAndUpdate(
    query,
    {
      email,
      countryCode,
      phoneNumber,
      fullPhone,
      otp,
      isVerified: false,
      createdAt: new Date(),
      ...(hashkey ? { hashkey } : {}),
    },
    { upsert: true, new: true }
  );

  if (email) {
    await sendOtpEmail(email, otp);
  } else if (fullPhone) {
    await sendOtpSMS(fullPhone, otp, hashkey);
  }
};

export const verifyOtp = async (
  contact: { email?: string; countryCode?: string; phoneNumber?: string },
  otp: string
) => {
  let { email, countryCode, phoneNumber } = contact;

  email = email?.toLowerCase().trim();
  countryCode = countryCode?.trim();
  phoneNumber = phoneNumber?.replace(/\D/g, '').trim();
  const fullPhone = countryCode && phoneNumber ? `${countryCode}${phoneNumber}` : undefined;

  const query = email
    ? { email }
    : fullPhone
    ? { fullPhone }
    : undefined as never;

  if (!query) {
    throw new Error('Email or phone is required');
  }

  const userLog = await UserLog.findOne(query);

  if (!userLog) throw new Error('User not found');
  if (userLog.otp !== otp) throw new Error('Invalid OTP');

  userLog.isVerified = true;
  await userLog.save();
  return true;
};
