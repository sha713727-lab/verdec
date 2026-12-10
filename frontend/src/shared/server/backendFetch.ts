import "server-only";

import { cookies } from "next/headers";

export class BackendConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "BackendConfigError";
  }
}

export function getBackendUrl(): string {
  const url = process.env.BACKEND_URL?.trim();
  if (!url) {
    throw new BackendConfigError("Missing required config: BACKEND_URL");
  }
  return url.replace(/\/$/, "");
}

async function requestBackend(
  path: string,
  init: RequestInit,
  cookieHeader: string | null,
): Promise<Response> {
  const base = getBackendUrl();
  const headers = new Headers(init.headers);
  if (cookieHeader) {
    headers.set("cookie", cookieHeader);
  }
  if (init.body && !headers.has("content-type")) {
    headers.set("content-type", "application/json");
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10_000);
  try {
    return await fetch(`${base}${path}`, {
      ...init,
      headers,
      cache: "no-store",
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timeout);
  }
}

/** Session-aware Backend call (admin BFF). Do not use from generateStaticParams. */
export async function backendFetch(
  path: string,
  init: RequestInit = {},
): Promise<Response> {
  const cookieStore = await cookies();
  const cookieHeader = cookieStore
    .getAll()
    .map((item) => `${item.name}=${item.value}`)
    .join("; ");
  return requestBackend(path, init, cookieHeader || null);
}

/** Public Backend call — no cookies(); safe at build / generateStaticParams. */
export async function backendPublicFetch(
  path: string,
  init: RequestInit = {},
): Promise<Response> {
  return requestBackend(path, init, null);
}

async function readBackendJson<T>(
  response: Response,
): Promise<
  | { ok: true; data: T; status: number }
  | { ok: false; status: number; message: string }
> {
  const body: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    const message =
      body &&
      typeof body === "object" &&
      "error" in body &&
      body.error &&
      typeof body.error === "object" &&
      "message" in body.error &&
      typeof body.error.message === "string"
        ? body.error.message
        : `Backend error ${response.status}`;
    return { ok: false, status: response.status, message };
  }
  return { ok: true, data: body as T, status: response.status };
}

function mapBackendError(error: unknown): {
  ok: false;
  status: number;
  message: string;
} {
  if (error instanceof BackendConfigError) {
    return { ok: false, status: 503, message: error.message };
  }
  return {
    ok: false,
    status: 503,
    message: error instanceof Error ? error.message : "Backend unavailable",
  };
}

export async function backendJson<T>(
  path: string,
  init?: RequestInit,
): Promise<
  | { ok: true; data: T; status: number }
  | { ok: false; status: number; message: string }
> {
  try {
    return await readBackendJson<T>(await backendFetch(path, init));
  } catch (error) {
    return mapBackendError(error);
  }
}

export async function backendPublicJson<T>(
  path: string,
  init?: RequestInit,
): Promise<
  | { ok: true; data: T; status: number }
  | { ok: false; status: number; message: string }
> {
  try {
    return await readBackendJson<T>(await backendPublicFetch(path, init));
  } catch (error) {
    return mapBackendError(error);
  }
}
