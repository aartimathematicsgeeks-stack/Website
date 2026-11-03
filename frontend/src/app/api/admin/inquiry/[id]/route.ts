import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { deleteLead } from "@/lib/db";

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
    const ok = await deleteLead(id);
    if (!ok) {
      return NextResponse.json({ detail: "Inquiry not found" }, { status: 404 });
    }
    return NextResponse.json({ message: "Inquiry deleted successfully", inquiry_id: id });
  } catch (err: any) {
    return NextResponse.json({ detail: err.message || "Failed to delete inquiry" }, { status: 500 });
  }
}

