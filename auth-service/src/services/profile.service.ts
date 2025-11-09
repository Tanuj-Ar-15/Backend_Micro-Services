import httpStatus from 'http-status';
import { Op } from 'sequelize';
import { User } from '../models';
import { ApiError } from '../utils/ApiError';
import { IUserUpdate } from '../types/profile.types';

const getProfile = async (userId: string) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new ApiError(httpStatus.NOT_FOUND, 'User not found');
  }
  return user;
};

const updateProfile = async (userId: string, updateBody: IUserUpdate) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new ApiError(httpStatus.NOT_FOUND, 'User not found');
  }

  // Check for email uniqueness if email is being updated
  if (updateBody.email && updateBody.email !== user.email) {
    const emailExists = await User.findOne({
      email: updateBody.email,
      _id: { $ne: userId }, // Mongoose equivalent of Op.ne
    });
    if (emailExists) {
      throw new ApiError(httpStatus.BAD_REQUEST, 'Email already in use');
    }
  }

  Object.assign(user, updateBody);
  await user.save();
  return user;
};

export default updateProfile;

const deleteProfile = async (userId: string) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new ApiError(httpStatus.NOT_FOUND, 'User not found');
  }
  await user.deleteOne();
};

export {
  getProfile,
  updateProfile,
  deleteProfile,
};