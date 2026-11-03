import { NextRequest, NextResponse } from "next/server";
import { getGameSession } from "@/lib/db";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ sessionId: string }> }
) {
  try {
    const { sessionId } = await params;
    const session = await getGameSession(sessionId);
    if (!session) {
      return NextResponse.json({ detail: "Game session not found" }, { status: 404 });
    }
    return NextResponse.json(session);
  } catch (err: any) {
    return NextResponse.json({ detail: err.message || "Failed to fetch session" }, { status: 500 });
  }
}

