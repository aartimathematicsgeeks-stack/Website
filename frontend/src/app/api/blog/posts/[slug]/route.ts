import { NextRequest, NextResponse } from "next/server";
import { getBlogPostBySlug } from "@/lib/db";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const post = await getBlogPostBySlug(slug);
    if (!post) {
      return NextResponse.json({ detail: "Blog post not found" }, { status: 404 });
    }
    return NextResponse.json(post);
  } catch (err: any) {
    return NextResponse.json({ detail: err.message || "Failed to fetch blog post" }, { status: 500 });
  }
}

