import { NextRequest, NextResponse } from "next/server";
import { generateQuestions } from "@/lib/question-generator";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const topic = searchParams.get("topic") || "mental_math";
    const difficulty = Number(searchParams.get("difficulty")) || 2;
    const count = Number(searchParams.get("count")) || 10;

    const questions = generateQuestions(topic, difficulty, count, true);

    return NextResponse.json({
      topic,
      difficulty,
      count: questions.length,
      questions,
    });
  } catch (err: any) {
    return NextResponse.json({ detail: err.message || "Failed to generate questions" }, { status: 500 });
  }
}

