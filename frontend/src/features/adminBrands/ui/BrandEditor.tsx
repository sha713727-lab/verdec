"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import styles from "@/features/adminShell/ui/AdminShell.module.css";
import editorStyles from "@/features/adminCms/ui/InsightEditor.module.css";
import {
  readApiErrorMessage,
  slugifyBrandName,
} from "@/features/adminBrands/model/brandSlug";
import { CmsImageUpload } from "@/features/adminCms/ui/CmsImageUpload";

export type BrandEditorValues = {
  slug: string;
  name: string;
  externalUrl: string;
  logoPath: string;
  hoverLogoPath: string;
  shape: "circle" | "square" | "hexagon" | "diamond" | "pentagon";
  sortOrder: number;
  logoWidth: number;
  logoHeight: number;
  isWordmark: boolean;
  isActive: boolean;
};

type BrandEditorProps = {
  mode: "create" | "edit";
  brandId?: string;
  initial: BrandEditorValues;
};

export function BrandEditor({ mode, brandId, initial }: BrandEditorProps) {
  const router = useRouter();
  const [values, setValues] = useState(initial);
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function update<K extends keyof BrandEditorValues>(
    key: K,
    value: BrandEditorValues[K],
  ) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  async function save() {
    setMessage(null);
    const name = values.name.trim();
    const slug =
      values.slug.trim() ||
      (mode === "create" ? slugifyBrandName(name) : values.slug.trim());
    if (!name) {
      setMessage("Name is required");
      return;
    }
    if (!slug) {
      setMessage("Slug is required");
      return;
    }
    if (!values.logoPath.trim()) {
      setMessage("Upload a color logo before saving");
      return;
    }
    const payload = {
      ...values,
      name,
      slug,
      hoverLogoPath: values.hoverLogoPath.trim() || values.logoPath.trim(),
    };
    const path =
      mode === "create"
        ? "/api/backend/admin/brands"
        : `/api/backend/admin/brands/${brandId}`;
    const response = await fetch(path, {
      method: mode === "create" ? "POST" : "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });
    const body: unknown = await response.json().catch(() => null);
    if (!response.ok) {
      setMessage(readApiErrorMessage(body, "Save failed"));
      return;
    }
    const id =
      body &&
      typeof body === "object" &&
      "brand" in body &&
      body.brand &&
      typeof body.brand === "object" &&
      "id" in body.brand &&
      typeof body.brand.id === "string"
        ? body.brand.id
        : brandId;
    setMessage("Saved");
    startTransition(() => {
      if (mode === "create" && id) {
        router.replace(`/admin/brands/${id}`);
      }
      router.refresh();
    });
  }

  async function removeBrand(kind: "archive" | "delete") {
    if (!brandId) return;
    const confirmed = window.confirm(
      kind === "delete"
        ? "Permanently delete this brand?"
        : "Hide this brand from the About OUR WORK section?",
    );
    if (!confirmed) return;
    setMessage(null);
    const response = await fetch(
      kind === "delete"
        ? `/api/backend/admin/brands/${brandId}`
        : `/api/backend/admin/brands/${brandId}/archive`,
      { method: kind === "delete" ? "DELETE" : "POST" },
    );
    if (!response.ok) {
      const body: unknown = await response.json().catch(() => null);
      const detail =
        body &&
        typeof body === "object" &&
        "error" in body &&
        body.error &&
        typeof body.error === "object" &&
        "message" in body.error &&
        typeof body.error.message === "string"
          ? body.error.message
          : `${kind} failed`;
      setMessage(detail);
      return;
    }
    startTransition(() => {
      router.replace("/admin/brands");
      router.refresh();
    });
  }

  return (
    <div className={editorStyles.wrap}>
      <label className={editorStyles.label}>
        Name
        <input
          className={editorStyles.input}
          value={values.name}
          onChange={(e) => {
            const name = e.target.value;
            setValues((prev) => {
              const shouldSyncSlug =
                mode === "create" &&
                (!prev.slug || prev.slug === slugifyBrandName(prev.name));
              return {
                ...prev,
                name,
                slug: shouldSyncSlug ? slugifyBrandName(name) : prev.slug,
              };
            });
          }}
        />
      </label>
      <label className={editorStyles.label}>
        Slug {mode === "edit" ? "(locked)" : "(auto from name)"}
        <input
          className={editorStyles.input}
          value={values.slug}
          disabled={mode === "edit"}
          onChange={(e) => update("slug", e.target.value)}
        />
      </label>
      <label className={editorStyles.label}>
        External URL
        <input
          className={editorStyles.input}
          value={values.externalUrl}
          onChange={(e) => update("externalUrl", e.target.value)}
        />
      </label>
      <CmsImageUpload
        label="Logo (color)"
        folder="brands"
        kind="color"
        value={values.logoPath}
        onUploaded={(publicPath, dimensions) => {
          setValues((prev) => ({
            ...prev,
            logoPath: publicPath,
            ...(dimensions
              ? {
                  logoWidth: dimensions.width,
                  logoHeight: dimensions.height,
                }
              : {}),
          }));
        }}
      />
      <CmsImageUpload
        label="Hover logo (white)"
        folder="brands"
        kind="white"
        value={values.hoverLogoPath}
        onUploaded={(publicPath) => update("hoverLogoPath", publicPath)}
      />
      <label className={editorStyles.label}>
        Tile shape
        <select
          className={editorStyles.input}
          value={values.shape}
          onChange={(e) =>
            update("shape", e.target.value as BrandEditorValues["shape"])
          }
        >
          <option value="circle">circle</option>
          <option value="square">square</option>
          <option value="hexagon">hexagon</option>
          <option value="diamond">diamond</option>
          <option value="pentagon">pentagon</option>
        </select>
      </label>
      <label className={editorStyles.label}>
        Sort order
        <input
          className={editorStyles.input}
          type="number"
          value={values.sortOrder}
          onChange={(e) => update("sortOrder", Number(e.target.value) || 0)}
        />
      </label>
      <label className={editorStyles.label}>
        Logo width
        <input
          className={editorStyles.input}
          type="number"
          value={values.logoWidth}
          onChange={(e) => update("logoWidth", Number(e.target.value) || 1200)}
        />
      </label>
      <label className={editorStyles.label}>
        Logo height
        <input
          className={editorStyles.input}
          type="number"
          value={values.logoHeight}
          onChange={(e) => update("logoHeight", Number(e.target.value) || 1200)}
        />
      </label>
      <label className={editorStyles.label}>
        <span>
          <input
            type="checkbox"
            checked={values.isWordmark}
            onChange={(e) => update("isWordmark", e.target.checked)}
          />{" "}
          Wordmark logo
        </span>
      </label>
      <label className={editorStyles.label}>
        <span>
          <input
            type="checkbox"
            checked={values.isActive}
            onChange={(e) => update("isActive", e.target.checked)}
          />{" "}
          Show on About OUR WORK
        </span>
      </label>
      {message ? <p className={styles.muted}>{message}</p> : null}
      <div className={editorStyles.actions}>
        <button
          type="button"
          className={styles.button}
          disabled={isPending}
          onClick={() => void save()}
        >
          {mode === "create" ? "Create brand" : "Save changes"}
        </button>
        {mode === "edit" ? (
          <>
            <button
              type="button"
              className={`${styles.button} ${styles.buttonGhost}`}
              disabled={isPending}
              onClick={() => void removeBrand("archive")}
            >
              Remove from site
            </button>
            <button
              type="button"
              className={`${styles.button} ${styles.buttonGhost}`}
              disabled={isPending}
              onClick={() => void removeBrand("delete")}
            >
              Delete permanently
            </button>
          </>
        ) : null}
      </div>
    </div>
  );
}
