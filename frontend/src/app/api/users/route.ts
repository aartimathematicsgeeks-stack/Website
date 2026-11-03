import { NextRequest, NextResponse } from "next/server";
import { requireAdmin, hashPassword } from "@/lib/auth";
import { getUsers, createUser, getUserByEmail } from "@/lib/db";

export async function GET(req: NextRequest) {
  const admin = requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ detail: "Unauthorized admin access required" }, { status: 401 });
  }

  try {
    const users = await getUsers();
    return NextResponse.json(users);
  } catch (err: any) {
    return NextResponse.json({ detail: err.message || "Failed to fetch users" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const admin = requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ detail: "Unauthorized admin access required" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const {
      name,
      email,
      phone,
      password,
      studentClass = "",
      student_class = "",
      board = "",
      role = "student",
    } = body;

    if (!name || !email || !phone || !password) {
      return NextResponse.json({ detail: "Name, email, phone, and password are required" }, { status: 400 });
    }

    const existing = await getUserByEmail(email);
    if (existing) {
      return NextResponse.json({ detail: "A user with this email already exists" }, { status: 409 });
    }

    const hashedPassword = await hashPassword(password);
    const user = await createUser({
      name,
      email,
      phone,
      student_class: studentClass || student_class || "",
      board,
      role: role as "admin" | "student",
      status: "active",
      hashed_password: hashedPassword,
    });

    const { hashed_password: _, ...safeUser } = user;
    return NextResponse.json(safeUser, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ detail: err.message || "Failed to create user" }, { status: 500 });
  }
}

