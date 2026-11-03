import { NextResponse } from "next/server";
import { getTestimonialStats } from "@/lib/db";

export async function GET() {
  try {
    const stats = await getTestimonialStats();
    return NextResponse.json(stats);
  } catch (err: any) {
    return NextResponse.json({ detail: err.message || "Failed to fetch testimonial stats" }, { status: 500 });
  }
}

