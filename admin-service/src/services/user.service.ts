import httpStatus from 'http-status';
import User from "../models/user.model";
import { ApiError } from '../utils/ApiError';

interface QueryOptions {
  sortBy?: string;
  limit?: number;
  page?: number;
}

/**
 * Create a user
 * @param {Object} userBody
 * @returns {Promise<User>}
 */
const createUser = async (userBody: any) => {
  if (await User.isEmailTaken(userBody.email)) {
    throw new ApiError(httpStatus.BAD_REQUEST, 'Email already taken');
  }
  return User.create(userBody);
};

/**
 * Query for users
 * @param {Object} filter - Mongoose filter
 * @param {Object} options - Query options
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page (default = 10)
 * @param {number} [options.page] - Current page (default = 1)
 * @returns {Promise<QueryResult>}
 */

interface QueryOptions {
  sortBy?: string;
  limit?: number;
  page?: number;
}

interface QueryResult {
  results: any[];
  page: number;
  limit: number;
  totalPages: number;
  totalResults: number;
}

const queryUsers = async (
  filter: Record<string, unknown> = {},
  options: QueryOptions = {}
): Promise<QueryResult> => {
  const { limit = 10, page = 1, sortBy } = options;
  const skip = (page - 1) * limit;

  let sort: Record<string, 1 | -1> = {};
  if (sortBy) {
    const [field, direction] = sortBy.split(':');
    sort[field] = direction === 'desc' ? -1 : 1;
  }

  const results = await User.find(filter)
    .sort(sort)
    .skip(skip)
    .limit(limit)
    .lean();

  const totalResults = await User.countDocuments(filter);

  return {
    results,
    page,
    limit,
    totalPages: Math.ceil(totalResults / limit),
    totalResults,
  };
};
/**
 * Get user by id
 * @param {number} id
 * @returns {Promise<User>}
 */
const getUserById = async (id: any) => {
  return User.findById(id);
};

/**
 * Get user password by if
 * @param {number} id
 * @returns {Promise<User>}
 */
const getUserPassword = async (id: any) => {
  return User.findById(id).select('+password');
};

/**
 * Get user by email
 * @param {string} email
 * @returns {Promise<User>}
 */
const getUserByEmail = async (email: string) => {
  return User.findOne({ email }).select('+password');
};

/**
 * Update user by id
 * @param {number} userId
 * @param {Object} updateBody
 * @returns {Promise<User>}
 */
const updateUserById = async (userId: any, updateBody: any) => {
  const user = await getUserById(userId);
  if (!user) {
    throw new ApiError(httpStatus.NOT_FOUND, 'User not found');
  }
  // if (updateBody.email && (await User.isEmailTaken(updateBody.email, userId))) {
  //   throw new ApiError(httpStatus.BAD_REQUEST, 'Email already taken');
  // }
  console.log("user", user);

  if (updateBody.isEmailVerified) {
    user.isEmailVerified = updateBody.isEmailVerified;
    await user.save();
    return user;
  }
  user.password = updateBody.password
  await user.save();
  return user;
};

/**
 * Delete user by id
 * @param {number} userId
 * @returns {Promise<User>}
 */
const deleteUserById = async (userId: any) => {
  const user = await getUserById(userId);
  if (!user) {
    throw new ApiError(httpStatus.NOT_FOUND, 'User not found');
  }
  await user.deleteOne()
  return user;
};
export {
  createUser,
  queryUsers,
  getUserById,
  getUserByEmail,
  updateUserById,
  deleteUserById,
  getUserPassword
};
