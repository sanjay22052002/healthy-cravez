import mongoose, { Schema, Document } from 'mongoose';
import bcrypt from 'bcryptjs';

export type RoleType = 'Customer' | 'Delivery Agent' | 'Store Manager' | 'Admin';

export interface IUser extends Document {
  fullName: string;
  email: string;
  phone?: string;
  role: RoleType;
  password: string;
  comparePassword(candidate: string): Promise<boolean>;
}

const UserSchema = new Schema<IUser>(
  {
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    phone: { type: String },
    role: {
      type: String,
      enum: ['Customer', 'Delivery Agent', 'Store Manager', 'Admin'],
      required: true
    },
    password: { type: String, required: true, minlength: 6 }
  },
  { timestamps: true }
);

// Hash password before save
UserSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

UserSchema.methods.comparePassword = async function (candidate: string): Promise<boolean> {
  return await bcrypt.compare(candidate, this.password);
};

export default mongoose.model<IUser>('User', UserSchema);
