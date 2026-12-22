import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { getTestimonialStats } from "@/lib/db";

export async function GET(req: NextRequest) {
  if (!requireAdmin(req)) {
    return NextResponse.json({ detail: "Admin access required" }, { status: 401 });
  }
  try {
    const stats = await getTestimonialStats();
    return NextResponse.json(stats);
  } catch (err: any) {
    return NextResponse.json({ detail: err.message || "Failed to fetch testimonial stats" }, { status: 500 });
  }
}

