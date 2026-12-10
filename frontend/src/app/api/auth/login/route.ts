import { NextResponse } from "next/server";

import { getBackendUrl } from "@/shared/server/backendFetch";

export async function POST(request: Request) {
  let backendUrl: string;
  try {
    backendUrl = getBackendUrl();
  } catch {
    return NextResponse.json(
      { error: { message: "Missing required config: BACKEND_URL" } },
      { status: 503 },
    );
  }

  const body = await request.text();
  const upstream = await fetch(`${backendUrl}/api/v1/auth/login`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      origin: request.headers.get("origin") ?? "",
    },
    body,
  });

  const responseBody = await upstream.text();
  const response = new NextResponse(responseBody, {
    status: upstream.status,
    headers: { "content-type": "application/json" },
  });

  const setCookie = upstream.headers.getSetCookie?.() ?? [];
  for (const cookie of setCookie) {
    response.headers.append("set-cookie", cookie);
  }
  const single = upstream.headers.get("set-cookie");
  if (setCookie.length === 0 && single) {
    response.headers.append("set-cookie", single);
  }

  return response;
}
