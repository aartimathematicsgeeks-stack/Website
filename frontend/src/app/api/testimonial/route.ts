import { NextRequest, NextResponse } from "next/server";
import { createTestimonial } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      name,
      studentClass = "",
      student_class = "",
      board = "",
      rating,
      testimonial,
      improvement = "",
    } = body;

    if (!name || !rating || !testimonial) {
      return NextResponse.json({ detail: "Name, rating, and testimonial are required" }, { status: 400 });
    }

    const item = await createTestimonial({
      name,
      student_class: studentClass || student_class || "",
      board,
      rating: Number(rating),
      testimonial,
      improvement,
    });

    return NextResponse.json(item, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ detail: err.message || "Failed to submit testimonial" }, { status: 500 });
  }
}

