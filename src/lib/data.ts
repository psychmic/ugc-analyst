import { Ranking } from "./models";
import { connectToDb } from "./utils";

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

export const getRankings = async () => {
  try {
    connectToDb();
    const rankings = await Ranking.find();
    return rankings as RankingType[];
  } catch (error) {
    console.log(error);
    throw new Error("Failed to fetch rankings");
  }
}

export const getRanking = async (date: Date) => {
  try {
    date.setUTCHours(0, 0, 0, 0);
    connectToDb();
    const ranking = await Ranking.findOne({ date });
    return ranking as RankingType;
  } catch (error) {
    console.log(error);
    throw new Error("Failed to fetch ranking");
  }
}