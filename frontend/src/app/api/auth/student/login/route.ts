import { NextRequest, NextResponse } from "next/server";
import { signJwt, verifyPassword } from "@/lib/auth";
import { getUserByEmail } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const { username, password } = await req.json();

    const user = await getUserByEmail(username);
    if (!user) {
      return NextResponse.json({ detail: "Student account not found with this email" }, { status: 401 });
    }

    if (user.status !== "active") {
      return NextResponse.json(
        { detail: "Your enrollment is currently pending or inactive. Please contact your instructor." },
        { status: 403 }
      );
    }

    const match = await verifyPassword(password, user.hashed_password);
    if (!match) {
      return NextResponse.json({ detail: "Invalid password" }, { status: 401 });
    }

    const token = signJwt({
      sub: user.id,
      role: user.role,
      email: user.email,
      name: user.name,
    });

    return NextResponse.json({
      access_token: token,
      token_type: "bearer",
    });
  } catch (err: any) {
    return NextResponse.json({ detail: err.message || "Login failed" }, { status: 500 });
  }
}

