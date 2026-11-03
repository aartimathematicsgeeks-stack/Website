import { NextRequest, NextResponse } from "next/server";
import { getLeaderboard } from "@/lib/db";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const limit = Number(searchParams.get("limit")) || 20;
    const leaderboard = await getLeaderboard(limit);

    const formatted = leaderboard.map((item, idx) => ({
      rank: idx + 1,
      player_name: item.player_name,
      score: item.total_correct,
      total_xp: item.total_xp,
      level: item.level,
      games_played: item.games_played,
    }));

    return NextResponse.json(formatted);
  } catch (err: any) {
    return NextResponse.json({ detail: err.message || "Failed to fetch leaderboard" }, { status: 500 });
  }
}

