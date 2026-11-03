import { NextRequest, NextResponse } from "next/server";
import { getBlogPosts } from "@/lib/db";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category") || undefined;
    const tag = searchParams.get("tag") || undefined;

    const posts = await getBlogPosts(category, tag, false);
    return NextResponse.json(posts);
  } catch (err: any) {
    return NextResponse.json({ detail: err.message || "Failed to fetch blog posts" }, { status: 500 });
  }
}

