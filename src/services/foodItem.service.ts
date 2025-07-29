import FoodItem from '../models/foodItem.model';
import { IFoodItem } from '../models/foodItem.model';

export const createFoodItem = async (data: Partial<IFoodItem>) => {
  return await FoodItem.create(data);
};

export const updateFoodItemByName = async (name: string, data: Partial<IFoodItem>) => {
    return await FoodItem.findOneAndUpdate({ name }, data, { new: true });
  };
  

export const deleteFoodItem = async (id: string) => {
  return await FoodItem.findByIdAndDelete(id);
};

export const getFoodItemById = async (id: string) => {
  return await FoodItem.findById(id);
};

export const getAllFoodItems = async () => {
  return await FoodItem.find();
};
