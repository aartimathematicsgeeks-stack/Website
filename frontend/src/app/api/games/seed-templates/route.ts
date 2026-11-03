import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { initDatabase } from "@/lib/db";

export async function POST(req: NextRequest) {
  const admin = requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ detail: "Unauthorized admin access required" }, { status: 401 });
  }

  try {
    await initDatabase();
    return NextResponse.json({ message: "Default templates initialized" });
  } catch (err: any) {
    return NextResponse.json({ detail: err.message || "Failed to seed templates" }, { status: 500 });
  }
}

