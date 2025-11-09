import mongoose, { Schema, Model } from 'mongoose';
import { tokenTypes } from '../config/tokens';

export interface IToken {
  token: string;
  user: mongoose.Types.ObjectId;
  type: string;
  expires: Date;
  blacklisted: boolean;
  ChainId: number;
  address: string;
  symbol: string;
  decimals: number;
}

const tokenSchema = new Schema(
  {
    ChainId: { type: Number, required: true },
    address: { type: String, required: true },
    symbol: { type: String, required: true },
    decimals: { type: Number, required: true },
    token: { type: String, required: true },
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    type: { type: String, enum: Object.values(tokenTypes), required: true },
    expires: { type: Date, required: true },
    blacklisted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// Indexes
tokenSchema.index({ token: 1 }, { unique: true });
tokenSchema.index({ user: 1, type: 1 });
tokenSchema.index({ expires: 1 });

// ✅ No generics here – avoids TS2590
const StableToken = mongoose.model('Stable_Token', tokenSchema)

export default StableToken;
