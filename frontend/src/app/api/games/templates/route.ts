import { NextRequest, NextResponse } from "next/server";
import { getGameTemplates } from "@/lib/db";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const topic = searchParams.get("topic") || undefined;
    const templates = await getGameTemplates(topic);
    return NextResponse.json(templates);
  } catch (err: any) {
    return NextResponse.json({ detail: err.message || "Failed to fetch game templates" }, { status: 500 });
  }
}

