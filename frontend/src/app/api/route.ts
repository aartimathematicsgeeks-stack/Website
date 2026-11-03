import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    name: "Mathematics Geek API",
    version: "3.0.0",
    status: "healthy",
    engine: "Next.js App Router API Routes + PostgreSQL",
    deployed_on: "Vercel",
  });
}

