"use client";

import NextImage from "next/image";
import { useId, useState } from "react";

import styles from "@/features/adminBrands/ui/BrandLogoUpload.module.css";

type CmsImageUploadProps = {
  label: string;
  folder: "brands" | "insights" | "media";
  kind?: string;
  value: string;
  onUploaded: (
    publicPath: string,
    dimensions?: { width: number; height: number },
  ) => void;
};

export function CmsImageUpload({
  label,
  folder,
  kind = "image",
  value,
  onUploaded,
}: CmsImageUploadProps) {
  const inputId = useId();
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFileChange(fileList: FileList | null) {
    const file = fileList?.[0];
    if (!file) return;
    setError(null);
    setIsUploading(true);
    try {
      const body = new FormData();
      body.set("file", file);
      body.set("folder", folder);
      body.set("kind", kind);
      const response = await fetch("/api/admin/media-upload", {
        method: "POST",
        body,
      });
      const payload: unknown = await response.json().catch(() => null);
      if (!response.ok) {
        const message =
          payload &&
          typeof payload === "object" &&
          "error" in payload &&
          payload.error &&
          typeof payload.error === "object" &&
          "message" in payload.error &&
          typeof payload.error.message === "string"
            ? payload.error.message
            : "Upload failed";
        setError(message);
        return;
      }
      const publicPath =
        payload &&
        typeof payload === "object" &&
        "publicPath" in payload &&
        typeof payload.publicPath === "string"
          ? payload.publicPath
          : null;
      if (!publicPath) {
        setError("Upload failed");
        return;
      }

      const objectUrl = URL.createObjectURL(file);
      const dimensions = await new Promise<
        { width: number; height: number } | undefined
      >((resolve) => {
        const img = document.createElement("img");
        img.onload = () => {
          resolve({ width: img.naturalWidth, height: img.naturalHeight });
          URL.revokeObjectURL(objectUrl);
        };
        img.onerror = () => {
          URL.revokeObjectURL(objectUrl);
          resolve(undefined);
        };
        img.src = objectUrl;
      });
      onUploaded(publicPath, dimensions);
    } catch {
      setError("Upload failed");
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={inputId}>
        {label}
      </label>
      <div className={styles.row}>
        <div className={styles.preview}>
          {value ? (
            <NextImage
              className={styles.previewImg}
              src={value}
              alt=""
              width={88}
              height={88}
              unoptimized
            />
          ) : (
            <span className={styles.previewEmpty}>No image</span>
          )}
        </div>
        <div className={styles.controls}>
          <input
            id={inputId}
            className={styles.fileInput}
            type="file"
            accept="image/webp,image/png,image/jpeg,image/svg+xml"
            disabled={isUploading}
            onChange={(e) => void handleFileChange(e.target.files)}
          />
          {value ? <p className={styles.path}>{value}</p> : null}
          {isUploading ? <p className={styles.status}>Uploading…</p> : null}
          {error ? <p className={styles.error}>{error}</p> : null}
        </div>
      </div>
    </div>
  );
}
