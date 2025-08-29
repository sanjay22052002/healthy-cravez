import mongoose, { Schema, Document } from "mongoose";

export interface ISubscriptionPlan extends Document {
  planName: string;
  price: number;
  billingCycle: string;
  description: string;
  features: string[];
}

const SubscriptionPlanSchema = new Schema<ISubscriptionPlan>({
  planName: { type: String, required: true },
  price: { type: Number, required: true },
  billingCycle: { type: String, enum: ["weekly", "monthly", "yearly"], required: true },
  description: { type: String, required: true },
  features: { type: [String], required: true }
}, { timestamps: true });

export default mongoose.model<ISubscriptionPlan>("SubscriptionPlan", SubscriptionPlanSchema);
