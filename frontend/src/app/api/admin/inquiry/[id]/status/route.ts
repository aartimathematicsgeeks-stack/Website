import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { updateLeadStatus } from "@/lib/db";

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
    const { status } = await req.json();

    const ok = await updateLeadStatus(id, status);
    if (!ok) {
      return NextResponse.json({ detail: "Inquiry not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Status updated successfully", inquiry_id: id, new_status: status });
  } catch (err: any) {
    return NextResponse.json({ detail: err.message || "Failed to update status" }, { status: 500 });
  }
}

