import { RankingType } from "./const";
import { Ranking } from "./models";
import { connectToDb } from "./utils";
import { connection } from "next/server";

export const getRankings = async () => {
  'use server'
  try {
    connectToDb();
    await connection();
    let rankings = await Ranking.find();
    rankings = JSON.parse(JSON.stringify(rankings));
    return rankings as RankingType[];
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