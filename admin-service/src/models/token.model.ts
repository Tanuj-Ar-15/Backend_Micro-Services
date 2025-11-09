import { Schema, model, InferSchemaType, Types } from 'mongoose';
import { tokenTypes } from '../config/tokens';

const tokenSchema = new Schema(
  {
    token: { type: String, required: true, unique: true },
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    type: {
      type: String,
      enum: [
        tokenTypes.REFRESH,
        tokenTypes.RESET_PASSWORD,
        tokenTypes.VERIFY_EMAIL,
      ],
      required: true,
    },
    expires: { type: Date, required: true },
    blacklisted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// Indexes
tokenSchema.index({ token: 1 }, { unique: true });
tokenSchema.index({ user: 1, type: 1 });
tokenSchema.index({ expires: 1 });

// Auto infer schema type
export type IToken = InferSchemaType<typeof tokenSchema> & {
  _id: Types.ObjectId;
};

// ❗ Do NOT add <IToken> here — causes TS2590
const Token = model('Token', tokenSchema);

export default Token;
