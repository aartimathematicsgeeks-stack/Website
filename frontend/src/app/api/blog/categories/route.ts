import { NextResponse } from "next/server";
import { getBlogCategories } from "@/lib/db";

export async function GET() {
  try {
    const categories = await getBlogCategories();
    return NextResponse.json(categories);
  } catch (err: any) {
    return NextResponse.json({ detail: err.message || "Failed to fetch categories" }, { status: 500 });
  }
}

