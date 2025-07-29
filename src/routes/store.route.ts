import { Router } from 'express';
import * as storeController from '../controllers/store.controller';

const router = Router();

// POST - Create store
router.post("/poststore", storeController.createStore);

// GET - Get all stores
router.get("/getall", storeController.getAllStores);

// GET - Get store by name
router.get("/name/:storeName", storeController.getStoreByName);

// PUT - Update store by name
router.put("/:storeName", storeController.updateStoreByName);

// GET - Get store by ID
router.get("/:id", storeController.getStoreById);

// PUT - Update store by ID
router.put("/:id", storeController.updateStoreById);

// DELETE - Delete store by ID
router.delete('/:id', storeController.deleteStore);

export default router; 