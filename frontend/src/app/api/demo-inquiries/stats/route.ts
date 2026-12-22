import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { getLeadStats } from "@/lib/db";

export async function GET(req: NextRequest) {
  if (!requireAdmin(req)) {
    return NextResponse.json({ detail: "Admin access required" }, { status: 401 });
  }
  try {
    const stats = await getLeadStats();
    return NextResponse.json(stats);
  } catch (err: any) {
    return NextResponse.json({ detail: err.message || "Failed to fetch inquiry stats" }, { status: 500 });
  }
}

