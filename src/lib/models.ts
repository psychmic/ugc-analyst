import mongoose from 'mongoose';

interface RankingType {
  date: Date,
  assets: [
    {
      rank: number,
      id: number,
      assetType: number,
      name: string,
      description: string,
      price: number,
      favoriteCount: number,
      creatorTargetId: number,
      creatorType: string,
      creatorHasVerifiedBadge: boolean,
    }
  ],
  createdAt: Date,
  updatedAt: Date,
}

const assetSchema = new mongoose.Schema({
  rank: {
    type: Number,
    required: true,
  },
  id: {
    type: Number,
    required: true,
  },
  assetType: {
    type: Number,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  price: {
    type: Number,
    required: true,
  },
  favoriteCount: {
    type: Number,
    required: true,
  },
  creatorTargetId: {
    type: Number,
    required: true,
  },
  creatorType: {
    type: String,
    required: true,
  },
  creatorHasVerifiedBadge: {
    type: Boolean,
    required: true,
  },
}, { _id: false });

const rankingSchema = new mongoose.Schema<RankingType>({
  date: {
    type: Date,
    required: true,
    unique: true,
    index: true,
  },
  assets: [assetSchema],
}, { timestamps: true });

export const Ranking = mongoose.models.Ranking || mongoose.model<RankingType>("Ranking", rankingSchema);