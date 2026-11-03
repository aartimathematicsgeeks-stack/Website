import { NextRequest, NextResponse } from "next/server";
import { getTestimonials } from "@/lib/db";
import { getAuthenticatedUser } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const approvedOnlyParam = searchParams.get("approved_only");
    const user = getAuthenticatedUser(req);
    const isAdmin = user?.role === "admin";

    const approvedOnly = approvedOnlyParam !== null ? approvedOnlyParam === "true" : !isAdmin;
    const items = await getTestimonials(approvedOnly);
    return NextResponse.json(items);
  } catch (err: any) {
    return NextResponse.json({ detail: err.message || "Failed to fetch testimonials" }, { status: 500 });
  }
}

