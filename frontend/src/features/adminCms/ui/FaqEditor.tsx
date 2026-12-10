"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import styles from "@/features/adminShell/ui/AdminShell.module.css";
import editorStyles from "./InsightEditor.module.css";

export type FaqEditorValues = {
  question: string;
  answer: string;
  sortOrder: number;
  status: string;
};

type FaqEditorProps = {
  mode: "create" | "edit";
  faqId?: string;
  initial: FaqEditorValues;
};

export function FaqEditor({ mode, faqId, initial }: FaqEditorProps) {
  const router = useRouter();
  const [values, setValues] = useState(initial);
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function update<K extends keyof FaqEditorValues>(
    key: K,
    value: FaqEditorValues[K],
  ) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  async function save() {
    setMessage(null);
    if (!values.question.trim() || !values.answer.trim()) {
      setMessage("Question and answer are required");
      return;
    }
    const path =
      mode === "create"
        ? "/api/backend/admin/cms/faqs"
        : `/api/backend/admin/cms/faqs/${faqId}`;
    const response = await fetch(path, {
      method: mode === "create" ? "POST" : "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        question: values.question.trim(),
        answer: values.answer.trim(),
        sortOrder: values.sortOrder,
        status: values.status,
      }),
    });
    const body: unknown = await response.json().catch(() => null);
    if (!response.ok) {
      const detail =
        body &&
        typeof body === "object" &&
        "error" in body &&
        body.error &&
        typeof body.error === "object" &&
        "message" in body.error &&
        typeof body.error.message === "string"
          ? body.error.message
          : "Save failed";
      setMessage(detail);
      return;
    }
    const id =
      body &&
      typeof body === "object" &&
      "faq" in body &&
      body.faq &&
      typeof body.faq === "object" &&
      "id" in body.faq &&
      typeof body.faq.id === "string"
        ? body.faq.id
        : faqId;
    setMessage("Saved");
    startTransition(() => {
      if (mode === "create" && id) {
        router.replace(`/admin/cms/faqs/${id}`);
      }
      router.refresh();
    });
  }

  async function removeFaq(kind: "archive" | "delete") {
    if (!faqId) return;
    const confirmed = window.confirm(
      kind === "delete"
        ? "Permanently delete this FAQ?"
        : "Hide this FAQ from the public site?",
    );
    if (!confirmed) return;
    setMessage(null);
    const response = await fetch(
      kind === "delete"
        ? `/api/backend/admin/cms/faqs/${faqId}`
        : `/api/backend/admin/cms/faqs/${faqId}/archive`,
      { method: kind === "delete" ? "DELETE" : "POST" },
    );
    if (!response.ok) {
      setMessage(`${kind} failed`);
      return;
    }
    startTransition(() => {
      router.replace("/admin/cms/faqs");
      router.refresh();
    });
  }

  return (
    <div className={editorStyles.wrap}>
      <label className={editorStyles.label}>
        Question
        <input
          className={editorStyles.input}
          value={values.question}
          onChange={(e) => update("question", e.target.value)}
        />
      </label>
      <label className={editorStyles.label}>
        Answer
        <textarea
          className={editorStyles.textarea}
          rows={5}
          value={values.answer}
          onChange={(e) => update("answer", e.target.value)}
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
          {mode === "create" ? "Create FAQ" : "Save changes"}
        </button>
        {mode === "edit" ? (
          <>
            <button
              type="button"
              className={`${styles.button} ${styles.buttonGhost}`}
              disabled={isPending}
              onClick={() => void removeFaq("archive")}
            >
              Remove from site
            </button>
            <button
              type="button"
              className={`${styles.button} ${styles.buttonGhost}`}
              disabled={isPending}
              onClick={() => void removeFaq("delete")}
            >
              Delete permanently
            </button>
          </>
        ) : null}
      </div>
    </div>
  );
}
