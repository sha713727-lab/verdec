"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import styles from "@/features/adminShell/ui/AdminShell.module.css";
import {
  buildInsightPayload,
  type InsightEditorValues,
} from "@/features/adminCms/model/insightEditorValues";
import { CmsImageUpload } from "@/features/adminCms/ui/CmsImageUpload";
import editorStyles from "./InsightEditor.module.css";

type InsightEditorProps = {
  mode: "create" | "edit";
  insightId?: string;
  initial: InsightEditorValues;
};

export function InsightEditor({
  mode,
  insightId,
  initial,
}: InsightEditorProps) {
  const router = useRouter();
  const [values, setValues] = useState(initial);
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function update<K extends keyof InsightEditorValues>(
    key: K,
    value: InsightEditorValues[K],
  ) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  async function save() {
    setMessage(null);
    const path =
      mode === "create"
        ? "/api/backend/admin/insights"
        : `/api/backend/admin/insights/${insightId}`;
    const response = await fetch(path, {
      method: mode === "create" ? "POST" : "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(buildInsightPayload(values)),
    });
    if (!response.ok) {
      setMessage("Save failed");
      return;
    }
    const body: unknown = await response.json();
    const id =
      body &&
      typeof body === "object" &&
      "insight" in body &&
      body.insight &&
      typeof body.insight === "object" &&
      "id" in body.insight &&
      typeof body.insight.id === "string"
        ? body.insight.id
        : insightId;
    if (mode === "create" && values.status === "published" && id) {
      await fetch(`/api/backend/admin/insights/${id}/publish`, {
        method: "POST",
      });
    }
    setMessage("Saved");
    startTransition(() => {
      if (mode === "create" && id) {
        router.replace(`/admin/cms/insights/${id}`);
      }
      router.refresh();
    });
  }

  async function runPublish() {
    if (!insightId) return;
    setMessage(null);
    const response = await fetch(
      `/api/backend/admin/insights/${insightId}/publish`,
      { method: "POST" },
    );
    if (!response.ok) {
      setMessage("publish failed");
      return;
    }
    setMessage("publish ok");
    startTransition(() => router.refresh());
  }

  async function removeInsight(kind: "archive" | "delete") {
    if (!insightId) return;
    const confirmed = window.confirm(
      kind === "delete"
        ? "Permanently delete this insight?"
        : "Remove this insight from the public Insights page?",
    );
    if (!confirmed) return;
    setMessage(null);
    const response = await fetch(
      kind === "delete"
        ? `/api/backend/admin/insights/${insightId}`
        : `/api/backend/admin/insights/${insightId}/archive`,
      { method: kind === "delete" ? "DELETE" : "POST" },
    );
    if (!response.ok) {
      setMessage(`${kind} failed`);
      return;
    }
    startTransition(() => {
      router.replace("/admin/cms/insights");
      router.refresh();
    });
  }

  return (
    <div className={editorStyles.wrap}>
      <label className={editorStyles.label}>
        Title
        <input
          className={editorStyles.input}
          value={values.title}
          onChange={(e) => update("title", e.target.value)}
        />
      </label>
      <label className={editorStyles.label}>
        Card title lines (one per line)
        <textarea
          className={editorStyles.textarea}
          rows={3}
          value={values.titleLines}
          onChange={(e) => update("titleLines", e.target.value)}
        />
      </label>
      <label className={editorStyles.label}>
        Slug {mode === "edit" ? "(locked)" : ""}
        <input
          className={editorStyles.input}
          value={values.slug}
          disabled={mode === "edit"}
          onChange={(e) => update("slug", e.target.value)}
        />
      </label>
      <label className={editorStyles.label}>
        Summary
        <textarea
          className={editorStyles.textarea}
          rows={4}
          value={values.summary}
          onChange={(e) => update("summary", e.target.value)}
        />
      </label>
      <label className={editorStyles.label}>
        Role
        <select
          className={editorStyles.input}
          value={values.role}
          onChange={(e) =>
            update("role", e.target.value === "featured" ? "featured" : "index")
          }
        >
          <option value="index">index (reading grid)</option>
          <option value="featured">featured</option>
        </select>
      </label>
      <label className={editorStyles.label}>
        Sort order (NOTE / number)
        <input
          className={editorStyles.input}
          type="number"
          value={values.sortOrder}
          onChange={(e) => update("sortOrder", Number(e.target.value) || 0)}
        />
      </label>
      <label className={editorStyles.label}>
        Department
        <input
          className={editorStyles.input}
          value={values.department}
          onChange={(e) => update("department", e.target.value)}
        />
      </label>
      <label className={editorStyles.label}>
        Display name (meta left)
        <input
          className={editorStyles.input}
          value={values.name}
          onChange={(e) => update("name", e.target.value)}
        />
      </label>
      <label className={editorStyles.label}>
        Format (meta right)
        <input
          className={editorStyles.input}
          value={values.format}
          onChange={(e) => update("format", e.target.value)}
        />
      </label>
      <label className={editorStyles.label}>
        Category label
        <input
          className={editorStyles.input}
          value={values.category}
          onChange={(e) => update("category", e.target.value)}
        />
      </label>
      <CmsImageUpload
        label="Cover image"
        folder="insights"
        kind="cover"
        value={values.coverSrc}
        onUploaded={(publicPath, dimensions) => {
          setValues((prev) => ({
            ...prev,
            coverSrc: publicPath,
            ...(dimensions
              ? { coverWidth: dimensions.width, coverHeight: dimensions.height }
              : {}),
          }));
        }}
      />
      <label className={editorStyles.label}>
        Cover alt text
        <input
          className={editorStyles.input}
          value={values.coverAlt}
          onChange={(e) => update("coverAlt", e.target.value)}
        />
      </label>
      <label className={editorStyles.label}>
        SEO title
        <input
          className={editorStyles.input}
          value={values.seoTitle}
          onChange={(e) => update("seoTitle", e.target.value)}
        />
      </label>
      <label className={editorStyles.label}>
        SEO description
        <textarea
          className={editorStyles.textarea}
          rows={3}
          value={values.seoDescription}
          onChange={(e) => update("seoDescription", e.target.value)}
        />
      </label>
      <label className={editorStyles.label}>
        Status
        <select
          className={editorStyles.input}
          value={values.status}
          onChange={(e) => update("status", e.target.value)}
        >
          <option value="published">published</option>
          <option value="draft">draft</option>
          <option value="archived">archived</option>
        </select>
      </label>
      {message ? <p className={styles.muted}>{message}</p> : null}
      <div className={editorStyles.actions}>
        <button
          type="button"
          className={styles.button}
          disabled={isPending}
          onClick={() => void save()}
        >
          {mode === "create" ? "Create insight" : "Save changes"}
        </button>
        {mode === "edit" ? (
          <>
            <button
              type="button"
              className={`${styles.button} ${styles.buttonGhost}`}
              disabled={isPending}
              onClick={() => void runPublish()}
            >
              Publish
            </button>
            <button
              type="button"
              className={`${styles.button} ${styles.buttonGhost}`}
              disabled={isPending}
              onClick={() => void removeInsight("archive")}
            >
              Remove from site
            </button>
            <button
              type="button"
              className={`${styles.button} ${styles.buttonGhost}`}
              disabled={isPending}
              onClick={() => void removeInsight("delete")}
            >
              Delete permanently
            </button>
          </>
        ) : null}
      </div>
    </div>
  );
}
