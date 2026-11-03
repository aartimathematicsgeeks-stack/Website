import { NextRequest, NextResponse } from "next/server";
import { signJwt, verifyPassword } from "@/lib/auth";
import { getUserByEmail } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const { username, password } = await req.json();

    const expectedAdminUser = process.env.ADMIN_USERNAME || "admin";
    const expectedAdminPass = process.env.ADMIN_PASSWORD || "admin123";

    if (
      (username === expectedAdminUser && password === expectedAdminPass) ||
      (username === "admin@mathematicsgeek.com" && password === expectedAdminPass)
    ) {
      const token = signJwt({
        sub: username,
        role: "admin",
      });
      return NextResponse.json({
        access_token: token,
        token_type: "bearer",
      });
    }

    // Also check if admin exists in DB
    const dbUser = await getUserByEmail(username);
    if (dbUser && dbUser.role === "admin") {
      const match = await verifyPassword(password, dbUser.hashed_password);
      if (match) {
        const token = signJwt({
          sub: dbUser.id,
          role: "admin",
          email: dbUser.email,
        });
        return NextResponse.json({
          access_token: token,
          token_type: "bearer",
        });
      }
    }

    return NextResponse.json({ detail: "Invalid admin credentials" }, { status: 401 });
  } catch (err: any) {
    return NextResponse.json({ detail: err.message || "Login failed" }, { status: 500 });
  }
}

