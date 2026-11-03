import { NextResponse } from "next/server";
import { TOPIC_CONFIGS } from "@/lib/question-generator";

export async function GET() {
  const topics = Object.entries(TOPIC_CONFIGS).map(([id, cfg]) => ({
    id,
    name: cfg.name,
    class_range: cfg.class_range,
  }));
  return NextResponse.json(topics);
}

