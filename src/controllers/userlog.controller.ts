import { Request, Response, NextFunction } from 'express';
import { requestOtp, verifyOtp } from '../services/userlog.sevice';
import { sendSuccess, sendError } from '../utils/Responce';

export const sendOtp = async (req: Request, res: Response, next: NextFunction) => {
  const { email, countryCode, phoneNumber, hashkey } = req.body;
  if (!email && !(countryCode && phoneNumber)) {
    return sendError(res, 'Email or phone number is required', 400);
  }
  if (!email && countryCode && phoneNumber && !hashkey) {
    return sendError(res, 'hashkey is required for phone number', 400);
  }
  try {
    await requestOtp(req.body);
    return sendSuccess(res, 'OTP sent successfully');
  } catch (error) {
    return sendError(res, (error as Error).message, 400, error);
  }
};

export const verifyOtpController = async (req: Request, res: Response, next: NextFunction) => {
  const { otp } = req.body;
  if (!otp) {
    return sendError(res, 'OTP is required', 400);
  }

  try {
    const verified = await verifyOtp(req.body, otp);
    if (!verified) {
      return sendError(res, 'Invalid OTP', 400);
    }
    return sendSuccess(res, 'OTP verified successfully');
  } catch (error) {
    return sendError(res, (error as Error).message, 400, error);
  }
};
