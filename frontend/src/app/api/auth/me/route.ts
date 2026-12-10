import { NextResponse } from "next/server";

import { backendFetch, BackendConfigError } from "@/shared/server/backendFetch";

export async function GET() {
  try {
    const upstream = await backendFetch("/api/v1/auth/me");
    const body = await upstream.text();
    return new NextResponse(body, {
      status: upstream.status,
      headers: { "content-type": "application/json" },
    });
  } catch (error) {
    if (error instanceof BackendConfigError) {
      return NextResponse.json(
        { error: { message: error.message } },
        { status: 503 },
      );
    }
    throw error;
  }
}
