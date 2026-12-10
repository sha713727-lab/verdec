import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomBytes } from "node:crypto";

import { NextResponse } from "next/server";

import {
  backendFetch,
  BackendConfigError,
} from "@/shared/server/backendFetch";

const MAX_BYTES = 2 * 1024 * 1024;
const ALLOWED_TYPES = new Map<string, string>([
  ["image/webp", "webp"],
  ["image/png", "png"],
  ["image/jpeg", "jpg"],
  ["image/jpg", "jpg"],
  ["image/svg+xml", "svg"],
]);

const FOLDERS = new Set(["brands", "insights", "media"]);

function sanitizeBase(name: string): string {
  const base = name
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
  return base || "upload";
}

export async function POST(request: Request): Promise<Response> {
  try {
    const me = await backendFetch("/api/v1/auth/me");
    if (!me.ok) {
      return NextResponse.json(
        { error: { message: "Unauthorized" } },
        { status: 401 },
      );
    }

    const form = await request.formData();
    const file = form.get("file");
    const folderRaw = form.get("folder");
    const kindRaw = form.get("kind");
    const folder =
      typeof folderRaw === "string" && FOLDERS.has(folderRaw)
        ? folderRaw
        : "media";
    const kind =
      typeof kindRaw === "string" && kindRaw.trim()
        ? kindRaw.trim().toLowerCase().replace(/[^a-z0-9-]+/g, "-").slice(0, 24)
        : "image";

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: { message: "file required" } },
        { status: 400 },
      );
    }
    if (file.size <= 0 || file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: { message: "Image must be between 1 byte and 2 MiB" } },
        { status: 400 },
      );
    }

    const ext = ALLOWED_TYPES.get(file.type);
    if (!ext) {
      return NextResponse.json(
        { error: { message: "Use WebP, PNG, JPEG, or SVG" } },
        { status: 400 },
      );
    }

    const token = randomBytes(4).toString("hex");
    const filename = `${sanitizeBase(file.name)}-${kind}-${token}.${ext}`;
    const relativeDir =
      folder === "brands"
        ? path.join("images", "brands", "uploads")
        : path.join("images", "uploads", folder);
    const absoluteDir = path.join(process.cwd(), "public", relativeDir);
    await mkdir(absoluteDir, { recursive: true });

    const buffer = Buffer.from(await file.arrayBuffer());
    await writeFile(path.join(absoluteDir, filename), buffer);

    const publicPath =
      folder === "brands"
        ? `/images/brands/uploads/${filename}`
        : `/images/uploads/${folder}/${filename}`;

    return NextResponse.json({
      publicPath,
      mimeType: file.type,
      byteSize: file.size,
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
          message: error instanceof Error ? error.message : "Upload failed",
        },
      },
      { status: 500 },
    );
  }
}
