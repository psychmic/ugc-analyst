import { RankingType } from "./const";
import { Ranking } from "./models";
import { connectToDb } from "./utils";
import { connection } from "next/server";

export const getRankings = async (limit: number = 20) => {
  'use server'
  try {
    connectToDb();
    await connection();

    const allRankings: RankingType[] = [];
    let page = 0;
    let hasMore = true;

    while (hasMore) {
      let currentRankings = await Ranking.find()
        .skip((page * limit))
        .limit(limit)
      currentRankings = JSON.parse(JSON.stringify(currentRankings));
      console.log(`Fetched ${allRankings.length + currentRankings.length} documents`);

      if (currentRankings.length > 0) {
        allRankings.push(...currentRankings);
        page++;
      } else {
        hasMore = false;
      }
    }

    return allRankings;
  } catch (error) {
    console.log(error);
    throw new Error("Failed to fetch rankings");
  }
}

export const getRanking = async (date: Date) => {
  'use server'
  try {
    connectToDb();
    await connection();
    date.setUTCHours(0, 0, 0, 0);
    let ranking = await Ranking.findOne({ date });
    ranking = JSON.parse(JSON.stringify(ranking));
    return ranking as RankingType;
  } catch (error) {
    console.log(error);
    throw new Error("Failed to fetch ranking");
  }
}