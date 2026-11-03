import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { getLeads } from "@/lib/db";

export async function GET(req: NextRequest) {
  const admin = requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ detail: "Unauthorized admin access required" }, { status: 401 });
  }

  try {
    const leads = await getLeads();
    return NextResponse.json(leads);
  } catch (err: any) {
    return NextResponse.json({ detail: err.message || "Failed to fetch inquiries" }, { status: 500 });
  }
}

