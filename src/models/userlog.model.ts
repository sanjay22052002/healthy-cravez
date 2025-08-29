import mongoose, { Document, Schema } from 'mongoose';

export interface IUserLog extends Document {
  email?: string;
  countryCode?: string;
  phoneNumber?: string;
  fullPhone?: string;
  otp: string;
  isVerified: boolean;
  createdAt: Date;
  hashkey?: string;
}

const NewuserLogSchema = new Schema<IUserLog>({
  email: {
    type: String,
    lowercase: true,
    trim: true,
    sparse: true, // allows unique null values
  },
  countryCode: {
    type: String,
    match: /^\+\d{1,4}$/, // e.g. +91
  },
  phoneNumber: {
    type: String,
    match: /^\d{6,14}$/, // e.g. 9876543210
  },
  fullPhone: {
    type: String,
    unique: true,
    sparse: true,
  },
  hashkey: {
    type: String,
  },
  otp: {
    type: String,
    required: true,
  },
  isVerified: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
    expires: 300, // 5 minutes
  },
});


export default mongoose.model<IUserLog>('UserLog', NewuserLogSchema);
