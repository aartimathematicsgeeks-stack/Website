import { NextRequest, NextResponse } from "next/server";
import { requireAdmin, hashPassword } from "@/lib/auth";
import { updateUser } from "@/lib/db";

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
    const body = await req.json();

    if (body.password) {
      body.hashed_password = await hashPassword(body.password);
      delete body.password;
    }

    if (body.studentClass) {
      body.student_class = body.studentClass;
      delete body.studentClass;
    }

    const updated = await updateUser(id, body);
    if (!updated) {
      return NextResponse.json({ detail: "User not found" }, { status: 404 });
    }

    return NextResponse.json(updated);
  } catch (err: any) {
    return NextResponse.json({ detail: err.message || "Failed to update user" }, { status: 500 });
  }
}

