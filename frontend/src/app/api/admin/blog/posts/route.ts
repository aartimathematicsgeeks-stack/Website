import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { createBlogPost } from "@/lib/db";

export async function POST(req: NextRequest) {
  const admin = requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ detail: "Unauthorized admin access required" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const {
      title,
      slug,
      excerpt,
      content,
      category,
      tags = [],
      featured_image = "",
      meta_title = "",
      meta_description = "",
      meta_keywords = [],
      author = "Aarti Agarwal",
      read_time = 5,
      status = "published",
    } = body;

    if (!title || !slug || !excerpt || !content || !category) {
      return NextResponse.json({ detail: "Title, slug, excerpt, content, and category are required" }, { status: 400 });
    }

    const post = await createBlogPost({
      title,
      slug,
      excerpt,
      content,
      category,
      tags,
      featured_image,
      meta_title,
      meta_description,
      meta_keywords,
      author,
      read_time: Number(read_time),
      status,
    });

    return NextResponse.json(post, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ detail: err.message || "Failed to create blog post" }, { status: 500 });
  }
}

