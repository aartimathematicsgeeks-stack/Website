import { NextResponse } from "next/server";
import { getLeadStats } from "@/lib/db";

export async function GET() {
  try {
    const stats = await getLeadStats();
    return NextResponse.json(stats);
  } catch (err: any) {
    return NextResponse.json({ detail: err.message || "Failed to fetch inquiry stats" }, { status: 500 });
  }
}

