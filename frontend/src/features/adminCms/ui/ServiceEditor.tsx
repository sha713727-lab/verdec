"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import styles from "@/features/adminShell/ui/AdminShell.module.css";
import editorStyles from "./InsightEditor.module.css";

export type ServiceEditorValues = {
  slug: string;
  title: string;
  summary: string;
  number: string;
  descriptor: string;
  href: string;
  sortOrder: number;
  showOnHome: boolean;
  status: string;
  sectionEyebrow: string;
  sectionHeading: string;
};

type ServiceEditorProps = {
  mode: "create" | "edit";
  serviceId?: string;
  initial: ServiceEditorValues;
};

export function ServiceEditor({
  mode,
  serviceId,
  initial,
}: ServiceEditorProps) {
  const router = useRouter();
  const [values, setValues] = useState(initial);
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function update<K extends keyof ServiceEditorValues>(
    key: K,
    value: ServiceEditorValues[K],
  ) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  async function save() {
    setMessage(null);
    const path =
      mode === "create"
        ? "/api/backend/admin/cms/services"
        : `/api/backend/admin/cms/services/${serviceId}`;
    const response = await fetch(path, {
      method: mode === "create" ? "POST" : "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(values),
    });
    if (!response.ok) {
      setMessage("Save failed");
      return;
    }
    const body: unknown = await response.json();
    const id =
      body &&
      typeof body === "object" &&
      "service" in body &&
      body.service &&
      typeof body.service === "object" &&
      "id" in body.service &&
      typeof body.service.id === "string"
        ? body.service.id
        : serviceId;
    setMessage("Saved");
    startTransition(() => {
      if (mode === "create" && id) {
        router.replace(`/admin/cms/services/${id}`);
      }
      router.refresh();
    });
  }

  async function removeService(kind: "archive" | "delete") {
    if (!serviceId) return;
    const confirmed = window.confirm(
      kind === "delete"
        ? "Permanently delete this service?"
        : "Archive this service (hidden from the public homepage)?",
    );
    if (!confirmed) return;
    setMessage(null);
    const response = await fetch(
      kind === "delete"
        ? `/api/backend/admin/cms/services/${serviceId}`
        : `/api/backend/admin/cms/services/${serviceId}/archive`,
      { method: kind === "delete" ? "DELETE" : "POST" },
    );
    if (!response.ok) {
      setMessage(`${kind} failed`);
      return;
    }
    startTransition(() => {
      router.replace("/admin/cms/services");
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
        Slug {mode === "edit" ? "(locked)" : ""}
        <input
          className={editorStyles.input}
          value={values.slug}
          disabled={mode === "edit"}
          onChange={(e) => update("slug", e.target.value)}
        />
      </label>
      <label className={editorStyles.label}>
        Card description
        <textarea
          className={editorStyles.textarea}
          rows={4}
          value={values.summary}
          onChange={(e) => update("summary", e.target.value)}
        />
      </label>
      <label className={editorStyles.label}>
        Display number
        <input
          className={editorStyles.input}
          value={values.number}
          onChange={(e) => update("number", e.target.value)}
        />
      </label>
      <label className={editorStyles.label}>
        Category tag
        <input
          className={editorStyles.input}
          value={values.descriptor}
          onChange={(e) => update("descriptor", e.target.value)}
        />
      </label>
      <label className={editorStyles.label}>
        Link href
        <input
          className={editorStyles.input}
          value={values.href}
          onChange={(e) => update("href", e.target.value)}
        />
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
        Section eyebrow
        <input
          className={editorStyles.input}
          value={values.sectionEyebrow}
          onChange={(e) => update("sectionEyebrow", e.target.value)}
        />
      </label>
      <label className={editorStyles.label}>
        Section heading
        <input
          className={editorStyles.input}
          value={values.sectionHeading}
          onChange={(e) => update("sectionHeading", e.target.value)}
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
      <label className={editorStyles.label}>
        <span>
          <input
            type="checkbox"
            checked={values.showOnHome}
            onChange={(e) => update("showOnHome", e.target.checked)}
          />{" "}
          Show on homepage services section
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
          {mode === "create" ? "Create service" : "Save changes"}
        </button>
        {mode === "edit" ? (
          <>
            <button
              type="button"
              className={`${styles.button} ${styles.buttonGhost}`}
              disabled={isPending}
              onClick={() => void removeService("archive")}
            >
              Remove from site
            </button>
            <button
              type="button"
              className={`${styles.button} ${styles.buttonGhost}`}
              disabled={isPending}
              onClick={() => void removeService("delete")}
            >
              Delete permanently
            </button>
          </>
        ) : null}
      </div>
    </div>
  );
}
