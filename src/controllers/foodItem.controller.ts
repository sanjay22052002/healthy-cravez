
import { Request, Response } from 'express';
import * as foodItemService from '../services/foodItem.service';
import { successResponse, errorResponse } from '../utils/Responce';

// 👉 Create food item
export const createFood = async (req: Request, res: Response) => {
  try {
    const food = await foodItemService.createFoodItem(req.body);
    return successResponse(res, 'Food item created successfully', food, 201);
  } catch (err) {
    return errorResponse(res, 'Creation failed', err, 400);
  }
};

// 👉 Update food item by name
export const updateFoodByName = async (req: Request, res: Response) => {
  try {
    const updated = await foodItemService.updateFoodItemByName(req.params.name, req.body);
    if (!updated) return errorResponse(res, 'Food item not found', null, 404);
    return successResponse(res, 'Food item updated successfully', updated);
  } catch (err) {
    return errorResponse(res, 'Update failed', err, 400);
  }
};

// 👉 Delete food item by ID
export const deleteFood = async (req: Request, res: Response) => {
  try {
    const deleted = await foodItemService.deleteFoodItem(req.params.id);
    if (!deleted) return errorResponse(res, 'Food item not found', null, 404);
    return successResponse(res, 'Food item deleted successfully', deleted);
  } catch (err) {
    return errorResponse(res, 'Deletion failed', err, 400);
  }
};

// 👉 Get single food item by ID
export const getFoodById = async (req: Request, res: Response) => {
  try {
    const food = await foodItemService.getFoodItemById(req.params.id);
    if (!food) return errorResponse(res, 'Food item not found', null, 404);
    return successResponse(res, 'Food item fetched successfully', food);
  } catch (err) {
    return errorResponse(res, 'Fetch failed', err, 400);
  }
};

// 👉 Get all food items
export const getAllFoods = async (_req: Request, res: Response) => {
  try {
    const foods = await foodItemService.getAllFoodItems();
    return successResponse(res, 'All food items fetched successfully', foods);
  } catch (err) {
    return errorResponse(res, 'Failed to fetch food items', err, 500);
  }
};
