import { Ranking } from "./models";
import { connectToDb } from "./utils";

interface IRanking {
  date: Date,
  assets: [
    {
      id: number,
      assetType: number,
      rank: number,
      name: string,
      description: string,
      price: number,
      favoriteCount: number,
      creatorTargetId: number,
      creatorType: string,
      creatorHasVerifiedBadge: boolean,
    }
  ]
}

export const getRankings = async () => {
  try {
    connectToDb();
    const rankings = await Ranking.find();
    return rankings as IRanking[];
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
    return ranking as IRanking;
  } catch (error) {
    console.log(error);
    throw new Error("Failed to fetch ranking");
  }
}