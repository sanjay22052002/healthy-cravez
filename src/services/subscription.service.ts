import SubscriptionPlan, { ISubscriptionPlan } from "../models/subscription.model";

export const createPlan = async (planData: ISubscriptionPlan) => {
  const plan = new SubscriptionPlan(planData);
  return await plan.save();
};
export const getAllPlans = async () => {
    return await SubscriptionPlan.find();
  };
  
  export const getPlanById = async (id: string) => {
    return await SubscriptionPlan.findById(id);
  };
  export const updatePlan = async (id: string, updateData: Partial<ISubscriptionPlan>) => {
    return await SubscriptionPlan.findByIdAndUpdate(id, updateData, { new: true });
  };
  
  export const deletePlan = async (id: string) => {
    return await SubscriptionPlan.findByIdAndDelete(id);
  };