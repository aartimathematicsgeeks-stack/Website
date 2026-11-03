import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { approveTestimonial } from "@/lib/db";

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ detail: "Unauthorized admin access required" }, { status: 401 });
  }

  try {
    const { id } = await params;
    const { approved } = await req.json();

    const ok = await approveTestimonial(id, Boolean(approved));
    if (!ok) {
      return NextResponse.json({ detail: "Testimonial not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Testimonial approval status updated", testimonial_id: id });
  } catch (err: any) {
    return NextResponse.json({ detail: err.message || "Failed to update testimonial" }, { status: 500 });
  }
}

