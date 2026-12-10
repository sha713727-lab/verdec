import { NextResponse } from "next/server";

import {
  backendFetch,
  BackendConfigError,
} from "@/shared/server/backendFetch";

type RouteContext = { params: Promise<{ path: string[] }> };

async function proxy(
  request: Request,
  context: RouteContext,
): Promise<Response> {
  try {
    const { path } = await context.params;
    const targetPath = `/api/v1/${path.join("/")}`;
    const url = new URL(request.url);
    const search = url.search;
    const headers = new Headers({
      "content-type":
        request.headers.get("content-type") ?? "application/json",
    });
    const idempotencyKey = request.headers.get("idempotency-key");
    if (idempotencyKey) {
      headers.set("idempotency-key", idempotencyKey);
    }
    const init: RequestInit = {
      method: request.method,
      headers,
    };
    if (request.method !== "GET" && request.method !== "HEAD") {
      init.body = await request.text();
    }
    const upstream = await backendFetch(`${targetPath}${search}`, init);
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
    return NextResponse.json(
      {
        error: {
          message:
            error instanceof Error ? error.message : "Backend proxy failed",
        },
      },
      { status: 502 },
    );
  }
}

export const GET = proxy;
export const POST = proxy;
export const PATCH = proxy;
export const PUT = proxy;
export const DELETE = proxy;
