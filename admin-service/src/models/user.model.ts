import mongoose, { Model, Schema, Types } from 'mongoose';
import bcrypt from 'bcryptjs';
import { roles } from '../config/roles';
import Token from './token.model';

// ✅ Do NOT extend Document here
export interface IUser {
  _id: Types.ObjectId;
  name: string;
  email: string;
  password: string;
  role: string;
  isEmailVerified: boolean;
  isPasswordMatch(password: string): Promise<boolean>;
}

export interface IUserModel extends Model<IUser> {
  isEmailTaken(email: string, excludeUserId?: string): Promise<boolean>;
}

const userSchema = new Schema<IUser, IUserModel>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: [2, 'Name must be at least 2 characters long'],
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [/\S+@\S+\.\S+/, 'Invalid email format'],
    },
    password: {
      type: String,
      required: true,
      minlength: [8, 'Password must be at least 8 characters long'],
      validate: {
        validator: (value: string) =>
          /^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(value),
        message: 'Password must contain at least one letter and one number',
      },
      select: false,
    },
    role: {
      type: String,
      enum: roles,
      default: 'user',
    },
    isEmailVerified: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

// ✅ Instance method
userSchema.methods.isPasswordMatch = async function (password: string) {
  return bcrypt.compare(password, this.password);
};

// ✅ Static method
userSchema.statics.isEmailTaken = async function (email: string, excludeUserId?: string) {
  const user = await this.findOne({ email, _id: { $ne: excludeUserId } });
  return !!user;
};

// ✅ Cascade delete tokens
userSchema.pre('deleteOne', { document: true, query: false }, async function (next) {
  await Token.deleteMany({ user: this._id });
  next();
});

// ✅ Transform JSON response
userSchema.set('toJSON', {
  virtuals: true,
  transform: (_doc, ret: any) => {
    delete ret.password;
    delete ret.__v;
    return ret;
  },
});

// ✅ No TS2590 error anymore
const User = mongoose.model<IUser, IUserModel>('User', userSchema);

export default User;
