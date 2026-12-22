import { NextRequest, NextResponse } from "next/server";
import { getGameSession, updateGameSession } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);

    let sessionId = searchParams.get("session_id");
    let questionId = searchParams.get("question_id");
    let answer = searchParams.get("answer");
    let timeTaken = Number(searchParams.get("time_taken")) || 0;

    // Also check body if not in query params
    try {
      const body = await req.json();
      if (body) {
        sessionId = sessionId || body.session_id || body.sessionId;
        questionId = questionId || body.question_id || body.questionId;
        answer = answer || body.answer;
        timeTaken = timeTaken || body.time_taken || body.timeTaken || 0;
      }
    } catch {
      // Body was empty, proceed with searchParams
    }

    if (!sessionId || !questionId || answer === null || answer === undefined) {
      return NextResponse.json({ detail: "session_id, question_id, and answer are required" }, { status: 400 });
    }

    const session = await getGameSession(sessionId);
    if (!session || session.status !== "active") {
      return NextResponse.json({ detail: "Active game session not found" }, { status: 404 });
    }

    const question = session.questions.find((q: any) => q.id === questionId);
    if (!question) {
      return NextResponse.json({ detail: "Question not found" }, { status: 404 });
    }

    const isCorrect = String(answer).trim().toLowerCase() === String(question.correct_answer).trim().toLowerCase();

    const streak = isCorrect ? session.streak + 1 : 0;
    const bestStreak = Math.max(session.best_streak, streak);
    let xpEarned = 0;

    if (isCorrect) {
      xpEarned = 10;
      if (streak >= 2) xpEarned += 5;
      if (timeTaken > 0 && timeTaken < 5) xpEarned += 3;
    }

    const newScore = session.score + (isCorrect ? 1 : 0);
    const newTotalXp = session.xp_earned + xpEarned;
    const newTimeTaken = session.time_taken + timeTaken;

    const answerRecord = {
      question_id: questionId,
      answer: String(answer),
      is_correct: isCorrect,
      correct_answer: question.correct_answer,
      time_taken: timeTaken,
    };

    const updatedAnswers = [...session.answers, answerRecord];

    await updateGameSession(sessionId, {
      score: newScore,
      streak,
      best_streak: bestStreak,
      xp_earned: newTotalXp,
      time_taken: newTimeTaken,
      answers: updatedAnswers,
    });

    return NextResponse.json({
      is_correct: isCorrect,
      correct_answer: question.correct_answer,
      explanation: question.explanation,
      score: newScore,
      streak,
      xp_earned: xpEarned,
      total_xp: newTotalXp,
    });
  } catch (err: any) {
    return NextResponse.json({ detail: err.message || "Failed to submit answer" }, { status: 500 });
  }
}

