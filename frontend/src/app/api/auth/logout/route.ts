import { NextResponse } from "next/server";

import { backendFetch, BackendConfigError } from "@/shared/server/backendFetch";

export async function POST() {
  try {
    const upstream = await backendFetch("/api/v1/auth/logout", {
      method: "POST",
    });
    const response = NextResponse.json(
      { ok: true },
      { status: upstream.status },
    );
    const setCookie = upstream.headers.getSetCookie?.() ?? [];
    for (const cookie of setCookie) {
      response.headers.append("set-cookie", cookie);
    }
    return response;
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
