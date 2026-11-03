import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { deleteTestimonial } from "@/lib/db";

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ detail: "Unauthorized admin access required" }, { status: 401 });
  }

  try {
    const { id } = await params;
    const ok = await deleteTestimonial(id);
    if (!ok) {
      return NextResponse.json({ detail: "Testimonial not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Testimonial deleted successfully", testimonial_id: id });
  } catch (err: any) {
    return NextResponse.json({ detail: err.message || "Failed to delete testimonial" }, { status: 500 });
  }
}

