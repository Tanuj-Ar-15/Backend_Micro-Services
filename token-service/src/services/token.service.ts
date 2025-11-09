import jwt from 'jsonwebtoken';
import moment from 'moment';
import httpStatus from 'http-status';
import StableToken from '../models/token.model';
import { ApiError } from '../utils/ApiError';
import { IToken } from '../models/token.model';
import mongoose from 'mongoose';

/**
 * Create a token document
 * @param {mongoose.Types.ObjectId} userId - User ID
 * @param {Object} tokenData - Token details (without user)
 * @returns {Promise<IToken>}
 */
const createToken = async (userId: mongoose.Types.ObjectId, tokenData: Partial<IToken>) => {
  if (!userId) {
    throw new ApiError(httpStatus.BAD_REQUEST, 'User ID is required to create token');
  }

  const tokenDoc = {
    ...tokenData,
    user: userId, // attach user ID explicitly
  };

  return await StableToken.create(tokenDoc);
};

export { createToken };
