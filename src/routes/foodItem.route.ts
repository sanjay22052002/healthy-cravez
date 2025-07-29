
import { Router} from 'express';
import * as foodController from '../controllers/foodItem.controller';

const router = Router();

// POST - Create
router.post("/postfood", foodController.createFood);

// PUT - Update
// PUT - Update by food name instead of ID
router.put('/name/:name', foodController.updateFoodByName);


// DELETE - Delete
router.delete('/:id', foodController.deleteFood);

// GET - Get One
router.get('/:id', foodController.getFoodById);

// GET - Get All
router.get('/', foodController.getAllFoods);

export default router;
