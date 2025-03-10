'use server'

import { RankingType } from "./const";
import { Ranking } from "./models";
import { connectToDb } from "./utils";
import { connection } from "next/server";

export const getRankings = async (page: number = 0, limit: number = 20) => {
  try {
    connectToDb();
    await connection();

    const [currentRankings, totalRecords] = await Promise.all([
      Ranking.find().skip(page * limit).limit(limit),
      Ranking.countDocuments(),
    ]);

    return {
      rankings: JSON.parse(JSON.stringify(currentRankings)) as RankingType[],
      totalRecords,
    };
  } catch (error) {
    console.log(error);
    throw new Error("Failed to fetch rankings");
  }
}

export const getRanking = async (date: Date) => {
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