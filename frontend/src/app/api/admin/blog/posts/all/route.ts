import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { getBlogPosts } from "@/lib/db";

export async function GET(req: NextRequest) {
  const admin = requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ detail: "Unauthorized admin access required" }, { status: 401 });
  }

  try {
    const posts = await getBlogPosts(undefined, undefined, true);
    return NextResponse.json(posts);
  } catch (err: any) {
    return NextResponse.json({ detail: err.message || "Failed to fetch all blog posts" }, { status: 500 });
  }
}

