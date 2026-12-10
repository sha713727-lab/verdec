"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import styles from "@/features/adminShell/ui/AdminShell.module.css";
import editorStyles from "@/features/adminCms/ui/InsightEditor.module.css";

export type LeadEditorValues = {
  title: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  source: string;
  interestedService: string;
  brandId: string;
  assignedEmployeeId: string;
  requirements: string;
  notes: string;
  followUpOn: string;
  stage: string;
};

type LeadEditorProps = {
  mode: "create" | "edit";
  leadId?: string;
  initial: LeadEditorValues;
  brands: Array<{ id: string; name: string }>;
  employees: Array<{ id: string; full_name: string }>;
};

const STAGES = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "in_discussion", label: "In Discussion" },
  { value: "won", label: "Won" },
  { value: "lost", label: "Lost" },
] as const;

export function LeadEditor({
  mode,
  leadId,
  initial,
  brands,
  employees,
}: LeadEditorProps) {
  const router = useRouter();
  const [values, setValues] = useState(initial);
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function update<K extends keyof LeadEditorValues>(
    key: K,
    value: LeadEditorValues[K],
  ) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  async function save() {
    setMessage(null);
    if (!values.title.trim()) {
      setMessage("Title is required");
      return;
    }
    const path =
      mode === "create"
        ? "/api/backend/admin/leads"
        : `/api/backend/admin/leads/${leadId}`;
    const response = await fetch(path, {
      method: mode === "create" ? "POST" : "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        title: values.title.trim(),
        contactName: values.contactName,
        contactEmail: values.contactEmail || null,
        contactPhone: values.contactPhone || null,
        source: values.source,
        interestedService: values.interestedService,
        brandId: values.brandId || null,
        assignedEmployeeId: values.assignedEmployeeId || null,
        requirements: values.requirements,
        notes: values.notes,
        followUpOn: values.followUpOn || null,
        stage: values.stage,
      }),
    });
    const body: unknown = await response.json().catch(() => null);
    if (!response.ok) {
      setMessage("Save failed");
      return;
    }
    const id =
      body &&
      typeof body === "object" &&
      "lead" in body &&
      body.lead &&
      typeof body.lead === "object" &&
      "id" in body.lead &&
      typeof body.lead.id === "string"
        ? body.lead.id
        : leadId;
    setMessage("Saved");
    startTransition(() => {
      if (mode === "create" && id) router.replace(`/admin/sales-leads/${id}`);
      router.refresh();
    });
  }

  async function convertWon() {
    if (!leadId) return;
    setMessage(null);
    const key = crypto.randomUUID();
    const response = await fetch(
      `/api/backend/admin/leads/${leadId}/convert-won`,
      {
        method: "POST",
        headers: { "idempotency-key": key },
      },
    );
    if (!response.ok) {
      setMessage("Convert failed");
      return;
    }
    setMessage("Converted to client");
    startTransition(() => router.refresh());
  }

  return (
    <div className={editorStyles.wrap}>
      {(
        [
          ["Title", "title"],
          ["Customer name", "contactName"],
          ["Email", "contactEmail"],
          ["Phone", "contactPhone"],
          ["Inquiry source", "source"],
          ["Interested service", "interestedService"],
        ] as const
      ).map(([label, key]) => (
        <label key={key} className={editorStyles.label}>
          {label}
          <input
            className={editorStyles.input}
            value={values[key]}
            onChange={(e) => update(key, e.target.value)}
          />
        </label>
      ))}
      <label className={editorStyles.label}>
        Brand
        <select
          className={editorStyles.input}
          value={values.brandId}
          onChange={(e) => update("brandId", e.target.value)}
        >
          <option value="">Unassigned</option>
          {brands.map((brand) => (
            <option key={brand.id} value={brand.id}>
              {brand.name}
            </option>
          ))}
        </select>
      </label>
      <label className={editorStyles.label}>
        Assigned employee
        <select
          className={editorStyles.input}
          value={values.assignedEmployeeId}
          onChange={(e) => update("assignedEmployeeId", e.target.value)}
        >
          <option value="">Unassigned</option>
          {employees.map((employee) => (
            <option key={employee.id} value={employee.id}>
              {employee.full_name}
            </option>
          ))}
        </select>
      </label>
      <label className={editorStyles.label}>
        Requirements
        <textarea
          className={editorStyles.textarea}
          rows={3}
          value={values.requirements}
          onChange={(e) => update("requirements", e.target.value)}
        />
      </label>
      <label className={editorStyles.label}>
        Notes
        <textarea
          className={editorStyles.textarea}
          rows={3}
          value={values.notes}
          onChange={(e) => update("notes", e.target.value)}
        />
      </label>
      <label className={editorStyles.label}>
        Follow-up date
        <input
          className={editorStyles.input}
          type="date"
          value={values.followUpOn}
          onChange={(e) => update("followUpOn", e.target.value)}
        />
      </label>
      <label className={editorStyles.label}>
        Status
        <select
          className={editorStyles.input}
          value={values.stage}
          onChange={(e) => update("stage", e.target.value)}
        >
          {STAGES.map((stage) => (
            <option key={stage.value} value={stage.value}>
              {stage.label}
            </option>
          ))}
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
          {mode === "create" ? "Create lead" : "Save changes"}
        </button>
        {mode === "edit" ? (
          <button
            type="button"
            className={`${styles.button} ${styles.buttonGhost}`}
            disabled={isPending}
            onClick={() => void convertWon()}
          >
            Convert won → client
          </button>
        ) : null}
      </div>
    </div>
  );
}
