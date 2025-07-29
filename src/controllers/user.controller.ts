import { Request, Response } from 'express';
import * as userService from '../services/user.service';
import { successResponse, errorResponse } from '../utils/Responce';




// Create
export const createUser = async (req: Request, res: Response) => {
  try {
    const exists = await userService.getUserByEmail(req.body.email);
    if (exists) return errorResponse(res, 'Email already registered', null, 409);

    const user = await userService.createUser(req.body);
    const { password, ...safe } = user.toObject();
    return successResponse(res, 'User created successfully', safe, 201);
  } catch (err) {
    return errorResponse(res, 'User creation failed', err, 400);
  }
};

// Login
// Check credentials only
// export const login = async (req: Request, res: Response) => {
//     try {
//       const { email, password } = req.body;
//       const user = await userService.getUserByEmail(email);
//       if (!user) return errorResponse(res, 'User not found', null, 404);
  
//       const match = await user.comparePassword(password);
//       if (!match) return errorResponse(res, 'Incorrect password', null, 401);
  
//       const { password: _, ...safe } = user.toObject();
//       return successResponse(res, 'Login successful', safe);
//     } catch (err) {
//       return errorResponse(res, 'Login failed', err, 400);
//     }
//   };
  
// Get all
export const getAllUsers = async (_req: Request, res: Response) => {
  try {
    const users = await userService.getAllUsers();
    const safe = users.map(u => {
      const { password, ...rest } = u.toObject();
      return rest;
    });
    return successResponse(res, 'Users fetched', safe);
  } catch (err) {
    return errorResponse(res, 'Fetch failed', err, 500);
  }
};

// Get by id
export const getUserById = async (req: Request, res: Response) => {
  try {
    const user = await userService.getUserById(req.params.id);
    if (!user) return errorResponse(res, 'User not found', null, 404);
    const { password, ...safe } = user.toObject();
    return successResponse(res, 'User fetched', safe);
  } catch (err) {
    return errorResponse(res, 'Fetch failed', err, 400);
  }
};

// Get by role
export const getUsersByRole = async (req: Request, res: Response) => {
  try {
    const users = await userService.getUsersByRole(req.params.role as any);
    const safe = users.map(u => {
      const { password, ...rest } = u.toObject();
      return rest;
    });
    return successResponse(res, 'Users fetched by role', safe);
  } catch (err) {
    return errorResponse(res, 'Fetch failed', err, 400);
  }
};

// Update
export const updateUserByName = async (req: Request, res: Response) => {
    try {
      const updatedUser = await userService.updateUserByName(req.params.name, req.body);
      if (!updatedUser) return errorResponse(res, 'User not found', null, 404);
  
      const { password, ...safe } = updatedUser.toObject();
      return successResponse(res, 'User updated successfully', safe);
    } catch (err) {
      return errorResponse(res, 'Update failed', err, 400);
    }
  };
  

// Delete
export const deleteUser = async (req: Request, res: Response) => {
  try {
    const deleted = await userService.deleteUserById(req.params.id);
    if (!deleted) return errorResponse(res, 'User not found', null, 404);
    return successResponse(res, 'User deleted successfully', null);
  } catch (err) {
    return errorResponse(res, 'Deletion failed', err, 400);
  }
};
