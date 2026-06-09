import mongoose from 'mongoose';

const tokenTransactionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    actionType: {
      type: String,
      required: true,
      enum: ['consume', 'weekly_refresh'],
    },
    tokensUsed: {
      type: Number,
      required: true,
    },
    remainingTokens: {
      type: Number,
      required: true,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  }
);

const TokenTransaction = mongoose.model('TokenTransaction', tokenTransactionSchema);

export default TokenTransaction;
