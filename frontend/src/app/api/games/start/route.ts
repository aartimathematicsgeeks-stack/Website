import { NextRequest, NextResponse } from "next/server";
import { createGameSession } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const { template_id, player_name = "Anonymous" } = await req.json();
    if (!template_id) {
      return NextResponse.json({ detail: "template_id is required" }, { status: 400 });
    }

    const session = await createGameSession(template_id, player_name);
    if (!session) {
      return NextResponse.json({ detail: "Game template not found" }, { status: 404 });
    }

    // Strip answers and explanations from questions for client response
    const clientQuestions = session.questions.map((q: any) => ({
      id: q.id,
      text: q.text,
      options: q.options,
      topic: q.topic,
      difficulty: q.difficulty,
    }));

    return NextResponse.json({
      session_id: session.id,
      questions: clientQuestions,
      time_limit: session.time_limit,
      total: session.total,
      player_name: session.player_name,
    });
  } catch (err: any) {
    return NextResponse.json({ detail: err.message || "Failed to start game" }, { status: 500 });
  }
}

