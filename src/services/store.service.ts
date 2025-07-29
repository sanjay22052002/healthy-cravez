import Store from '../models/store.model';
import { IStore } from '../models/store.model';

export const createStore = async (data: Partial<IStore>) => {
  return await Store.create(data);
};

export const updateStoreById = async (id: string, data: Partial<IStore>) => {
  return await Store.findByIdAndUpdate(id, data, { new: true });
};

export const updateStoreByName = async (storeName: string, data: Partial<IStore>) => {
  return await Store.findOneAndUpdate({ storeName }, data, { new: true });
};

export const deleteStore = async (id: string) => {
  return await Store.findByIdAndDelete(id);
};

export const getStoreById = async (id: string) => {
  return await Store.findById(id);
};

export const getStoreByName = async (storeName: string) => {
  return await Store.findOne({ storeName });
};

export const getAllStores = async () => {
  return await Store.find();
}; 