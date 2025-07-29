import { Request, Response } from 'express';
import * as storeService from '../services/store.service';
import { successResponse, errorResponse } from '../utils/Responce';

// 👉 Create store
export const createStore = async (req: Request, res: Response) => {
  try {
    const store = await storeService.createStore(req.body);
    return successResponse(res, 'Store created successfully', store, 201);
  } catch (err) {
    return errorResponse(res, 'Creation failed', err, 400);
  }
};

// 👉 Update store by ID
export const updateStoreById = async (req: Request, res: Response) => {
  try {
    const updated = await storeService.updateStoreById(req.params.id, req.body);
    if (!updated) return errorResponse(res, 'Store not found', null, 404);
    return successResponse(res, 'Store updated successfully', updated);
  } catch (err) {
    return errorResponse(res, 'Update failed', err, 400);
  }
};

// 👉 Update store by name
export const updateStoreByName = async (req: Request, res: Response) => {
  try {
    const updated = await storeService.updateStoreByName(req.params.storeName, req.body);
    if (!updated) return errorResponse(res, 'Store not found', null, 404);
    return successResponse(res, 'Store updated successfully', updated);
  } catch (err) {
    return errorResponse(res, 'Update failed', err, 400);
  }
};

// 👉 Delete store by ID
export const deleteStore = async (req: Request, res: Response) => {
  try {
    const deleted = await storeService.deleteStore(req.params.id);
    if (!deleted) return errorResponse(res, 'Store not found', null, 404);
    return successResponse(res, 'Store deleted successfully', deleted);
  } catch (err) {
    return errorResponse(res, 'Deletion failed', err, 400);
  }
};

// 👉 Get single store by ID
export const getStoreById = async (req: Request, res: Response) => {
  try {
    const store = await storeService.getStoreById(req.params.id);
    if (!store) return errorResponse(res, 'Store not found', null, 404);
    return successResponse(res, 'Store fetched successfully', store);
  } catch (err) {
    return errorResponse(res, 'Fetch failed', err, 400);
  }
};

// 👉 Get single store by name
export const getStoreByName = async (req: Request, res: Response) => {
  try {
    const store = await storeService.getStoreByName(req.params.storeName);
    if (!store) return errorResponse(res, 'Store not found', null, 404);
    return successResponse(res, 'Store fetched successfully', store);
  } catch (err) {
    return errorResponse(res, 'Fetch failed', err, 400);
  }
};

// 👉 Get all stores
export const getAllStores = async (_req: Request, res: Response) => {
  try {
    const stores = await storeService.getAllStores();
    return successResponse(res, 'All stores fetched successfully', stores);
  } catch (err) {
    return errorResponse(res, 'Failed to fetch stores', err, 500);
  }
}; 