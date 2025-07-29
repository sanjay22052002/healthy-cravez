import User, { IUser, RoleType } from "../models/user.model"


export const createUser = async (data: Partial<IUser>) => {
  const user = new User(data);
  return await user.save();
};

export const getUserById = async (id: string) => User.findById(id);

export const getUserByEmail = async (email: string) => User.findOne({ email });

export const getAllUsers = async () => User.find();

export const getUsersByRole = async (role: RoleType) => User.find({ role });

/**
 * If password is part of update, use save() to trigger pre-save hashing.
 */
export const updateUserByName = async (name: string, data: Partial<IUser>) => {
    const user = await User.findOne({ fullName: name });
    if (!user) return null;
  
    if (data.password) {
      const bcrypt = require('bcryptjs');
      const salt = await bcrypt.genSalt(10);
      data.password = await bcrypt.hash(data.password, salt);
    }
  
    Object.assign(user, data);
    return await user.save();
  };
  

export const deleteUserById = async (id: string) => User.findByIdAndDelete(id);

export const login = async (email: string, password: string) => {
  const user = await User.findOne({ email });
  if (!user) return null;
  const match = await user.comparePassword(password);
  if (!match) return null;
  return user;
};
