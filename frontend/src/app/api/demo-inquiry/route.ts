import { NextRequest, NextResponse } from "next/server";
import { createLead } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      name,
      phone,
      email = "",
      city = "",
      state = "",
      country = "India",
      studentClass = "",
      student_class = "",
      board = "",
      preferredMode = "",
      preferred_mode = "",
      message = "",
      source = "website",
    } = body;

    if (!name || !phone) {
      return NextResponse.json({ detail: "Name and phone number are required" }, { status: 400 });
    }

    const lead = await createLead({
      name,
      phone,
      email,
      city,
      state,
      country,
      student_class: studentClass || student_class || "",
      board,
      preferred_mode: preferredMode || preferred_mode || "",
      message,
      source,
    });

    return NextResponse.json(lead, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ detail: err.message || "Failed to submit inquiry" }, { status: 500 });
  }
}

