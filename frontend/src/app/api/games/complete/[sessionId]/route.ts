import { NextRequest, NextResponse } from "next/server";
import { getGameSession, updateGameSession, upsertUserProgress } from "@/lib/db";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ sessionId: string }> }
) {
  try {
    const { sessionId } = await params;
    const session = await getGameSession(sessionId);
    if (!session) {
      return NextResponse.json({ detail: "Game session not found" }, { status: 404 });
    }

    if (session.status !== "completed") {
      await updateGameSession(sessionId, {
        status: "completed",
        completed_at: new Date().toISOString(),
      });

      // Update user progress / leaderboard
      if (session.player_name) {
        await upsertUserProgress(
          session.player_name,
          session.xp_earned,
          session.score,
          session.answers.length
        );
      }
    }

    return NextResponse.json({
      session_id: sessionId,
      score: session.score,
      total: session.total,
      xp_earned: session.xp_earned,
      best_streak: session.best_streak,
      time_taken: session.time_taken,
      answers: session.answers,
    });
  } catch (err: any) {
    return NextResponse.json({ detail: err.message || "Failed to complete game session" }, { status: 500 });
  }
}

