import { Router} from 'express';
import * as userController from '../controllers/user.controller';

const router = Router();

// Auth
// router.post("/auth/login", userController.login);

// CRUD
router.post("/user", userController.createUser);
router.get("/users", userController.getAllUsers);
router.get("/users/:id", userController.getUserById);
router.get("/users/role/:role", userController.getUsersByRole);
router.put("/users/name/:name", userController.updateUserByName);
router.delete("/users/:id", userController.deleteUser);

export default router;
