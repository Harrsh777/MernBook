import { NextResponse } from "next/server";

/**
 * Health check endpoint for the API.
 */
export async function GET() {
  return NextResponse.json({ ok: true, message: "API is running" });
}
