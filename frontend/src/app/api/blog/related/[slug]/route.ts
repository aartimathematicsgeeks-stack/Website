import { NextRequest, NextResponse } from "next/server";
import { getRelatedPosts } from "@/lib/db";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const { searchParams } = new URL(req.url);
    const limit = Number(searchParams.get("limit")) || 3;

    const posts = await getRelatedPosts(slug, limit);
    return NextResponse.json(posts);
  } catch (err: any) {
    return NextResponse.json({ detail: err.message || "Failed to fetch related posts" }, { status: 500 });
  }
}

