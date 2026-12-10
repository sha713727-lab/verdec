"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import styles from "@/features/adminShell/ui/AdminShell.module.css";
import editorStyles from "@/features/adminCms/ui/InsightEditor.module.css";

export type ProjectEditorValues = {
  name: string;
  clientId: string;
  brandId: string;
  description: string;
  startOn: string;
  deadlineOn: string;
  status: string;
  progressPercent: number;
  notes: string;
  deliverables: string;
  assigneeIds: string[];
};

type ProjectEditorProps = {
  mode: "create" | "edit";
  projectId?: string;
  initial: ProjectEditorValues;
  clients: Array<{ id: string; name: string }>;
  brands: Array<{ id: string; name: string }>;
  employees: Array<{ id: string; full_name: string }>;
};

const STATUSES = [
  { value: "pending", label: "Pending" },
  { value: "in_progress", label: "In Progress" },
  { value: "on_hold", label: "On Hold" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
] as const;

export function ProjectEditor({
  mode,
  projectId,
  initial,
  clients,
  brands,
  employees,
}: ProjectEditorProps) {
  const router = useRouter();
  const [values, setValues] = useState(initial);
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function update<K extends keyof ProjectEditorValues>(
    key: K,
    value: ProjectEditorValues[K],
  ) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  function toggleAssignee(id: string) {
    setValues((prev) => ({
      ...prev,
      assigneeIds: prev.assigneeIds.includes(id)
        ? prev.assigneeIds.filter((item) => item !== id)
        : [...prev.assigneeIds, id],
    }));
  }

  async function save() {
    setMessage(null);
    if (!values.name.trim() || !values.clientId) {
      setMessage("Project name and client are required");
      return;
    }
    const path =
      mode === "create"
        ? "/api/backend/admin/projects"
        : `/api/backend/admin/projects/${projectId}`;
    const response = await fetch(path, {
      method: mode === "create" ? "POST" : "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        name: values.name.trim(),
        clientId: values.clientId,
        brandId: values.brandId || null,
        description: values.description,
        startOn: values.startOn || null,
        deadlineOn: values.deadlineOn || null,
        status: values.status,
        progressPercent: values.progressPercent,
        notes: values.notes,
        deliverables: values.deliverables,
        assigneeIds: values.assigneeIds,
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
      "project" in body &&
      body.project &&
      typeof body.project === "object" &&
      "id" in body.project &&
      typeof body.project.id === "string"
        ? body.project.id
        : projectId;
    setMessage("Saved");
    startTransition(() => {
      if (mode === "create" && id) router.replace(`/admin/projects/${id}`);
      router.refresh();
    });
  }

  return (
    <div className={editorStyles.wrap}>
      <label className={editorStyles.label}>
        Project name
        <input
          className={editorStyles.input}
          value={values.name}
          onChange={(e) => update("name", e.target.value)}
        />
      </label>
      <label className={editorStyles.label}>
        Client
        <select
          className={editorStyles.input}
          value={values.clientId}
          onChange={(e) => update("clientId", e.target.value)}
        >
          <option value="">Select client</option>
          {clients.map((client) => (
            <option key={client.id} value={client.id}>
              {client.name}
            </option>
          ))}
        </select>
      </label>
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
        Description
        <textarea
          className={editorStyles.textarea}
          rows={3}
          value={values.description}
          onChange={(e) => update("description", e.target.value)}
        />
      </label>
      <label className={editorStyles.label}>
        Start date
        <input
          className={editorStyles.input}
          type="date"
          value={values.startOn}
          onChange={(e) => update("startOn", e.target.value)}
        />
      </label>
      <label className={editorStyles.label}>
        Deadline
        <input
          className={editorStyles.input}
          type="date"
          value={values.deadlineOn}
          onChange={(e) => update("deadlineOn", e.target.value)}
        />
      </label>
      <label className={editorStyles.label}>
        Status
        <select
          className={editorStyles.input}
          value={values.status}
          onChange={(e) => update("status", e.target.value)}
        >
          {STATUSES.map((status) => (
            <option key={status.value} value={status.value}>
              {status.label}
            </option>
          ))}
        </select>
      </label>
      <label className={editorStyles.label}>
        Progress (%)
        <input
          className={editorStyles.input}
          type="number"
          min={0}
          max={100}
          value={values.progressPercent}
          onChange={(e) =>
            update("progressPercent", Number(e.target.value) || 0)
          }
        />
      </label>
      <fieldset className={editorStyles.label}>
        <legend>Assigned employees</legend>
        {employees.map((employee) => (
          <label key={employee.id} style={{ display: "block" }}>
            <input
              type="checkbox"
              checked={values.assigneeIds.includes(employee.id)}
              onChange={() => toggleAssignee(employee.id)}
            />{" "}
            {employee.full_name}
          </label>
        ))}
      </fieldset>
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
        Deliverables
        <textarea
          className={editorStyles.textarea}
          rows={3}
          value={values.deliverables}
          onChange={(e) => update("deliverables", e.target.value)}
        />
      </label>
      {message ? <p className={styles.muted}>{message}</p> : null}
      <button
        type="button"
        className={styles.button}
        disabled={isPending}
        onClick={() => void save()}
      >
        {mode === "create" ? "Create project" : "Save changes"}
      </button>
    </div>
  );
}
