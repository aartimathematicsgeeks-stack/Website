import { NextRequest, NextResponse } from "next/server";
import { getAuthenticatedUser } from "@/lib/auth";
import { getUserById, getUserByEmail } from "@/lib/db";

export async function GET(req: NextRequest) {
  const tokenUser = getAuthenticatedUser(req);
  if (!tokenUser) {
    return NextResponse.json({ detail: "Not authenticated" }, { status: 401 });
  }

  try {
    let user = await getUserById(tokenUser.sub);
    if (!user && tokenUser.email) {
      const full = await getUserByEmail(tokenUser.email);
      if (full) {
        const { hashed_password: _, ...safe } = full;
        user = safe;
      }
    }

    if (!user) {
      return NextResponse.json({ detail: "User profile not found" }, { status: 404 });
    }

    return NextResponse.json(user);
  } catch (err: any) {
    return NextResponse.json({ detail: err.message || "Failed to fetch profile" }, { status: 500 });
  }
}

