import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { updateBlogPost, deleteBlogPost } from "@/lib/db";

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
    const updated = await updateBlogPost(id, body);
    if (!updated) {
      return NextResponse.json({ detail: "Blog post not found" }, { status: 404 });
    }
    return NextResponse.json({ message: "Post updated successfully", post: updated });
  } catch (err: any) {
    return NextResponse.json({ detail: err.message || "Failed to update blog post" }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ detail: "Unauthorized admin access required" }, { status: 401 });
  }

  try {
    const { id } = await params;
    const ok = await deleteBlogPost(id);
    if (!ok) {
      return NextResponse.json({ detail: "Blog post not found" }, { status: 404 });
    }
    return NextResponse.json({ message: "Post deleted successfully", post_id: id });
  } catch (err: any) {
    return NextResponse.json({ detail: err.message || "Failed to delete blog post" }, { status: 500 });
  }
}

