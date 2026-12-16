"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import styles from "@/features/adminShell/ui/AdminShell.module.css";
import editorStyles from "@/features/adminCms/ui/InsightEditor.module.css";
import {
  createDepartment,
  readApiMessage,
  renameDepartment,
  type DepartmentRecord,
} from "@/features/adminEmployees/model/employeeDepartmentApi";
import { DepartmentField } from "./DepartmentField";

export type EmployeeEditorValues = {
  fullName: string;
  email: string;
  phone: string;
  employeeCode: string;
  brandId: string;
  departmentId: string;
  designation: string;
  hiredOn: string;
  shiftTimings: string;
  monthlySalaryMajor: string;
  salaryCurrency: string;
  status: string;
};

type Department = DepartmentRecord & { brandId?: string | null };

type EmployeeEditorProps = {
  mode: "create" | "edit";
  employeeId?: string;
  initial: EmployeeEditorValues;
  brands: Array<{ id: string; name: string }>;
  brandsError?: string | null;
  departments: Department[];
  canManageSalary: boolean;
};

const STATUSES = [
  { value: "active", label: "Active" },
  { value: "inactive", label: "Inactive" },
  { value: "terminated", label: "Terminated" },
] as const;

const TEXT_FIELDS = [
  ["Full name", "fullName"],
  ["Email", "email"],
  ["Phone", "phone"],
  ["Employee ID", "employeeCode"],
  ["Designation", "designation"],
  ["Shift timings", "shiftTimings"],
] as const;

export function EmployeeEditor({
  mode,
  employeeId,
  initial,
  brands,
  brandsError = null,
  departments: initialDepartments,
  canManageSalary,
}: EmployeeEditorProps) {
  const router = useRouter();
  const [values, setValues] = useState(initial);
  const [departments, setDepartments] = useState(initialDepartments);
  const [deptQuery, setDeptQuery] = useState("");
  const [deptMessage, setDeptMessage] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function update<K extends keyof EmployeeEditorValues>(
    key: K,
    value: EmployeeEditorValues[K],
  ) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  async function handleAddDepartment() {
    setDeptMessage(null);
    const name = deptQuery.trim();
    if (!values.brandId) {
      setDeptMessage("Select a Verdechgroup brand from the Brand dropdown first.");
      return;
    }
    if (!name) {
      setDeptMessage("Type a department name in the search field first.");
      return;
    }
    const result = await createDepartment({
      name,
      brandId: values.brandId,
    });
    if (!result.ok) {
      setDeptMessage(result.message);
      return;
    }
    const dept = { ...result.department, brandId: values.brandId };
    setDepartments((prev) =>
      [...prev.filter((item) => item.id !== dept.id), dept].sort((a, b) =>
        a.name.localeCompare(b.name),
      ),
    );
    update("departmentId", dept.id);
    setDeptQuery("");
    setDeptMessage(`Department “${dept.name}” added.`);
  }

  async function handleRenameDepartment() {
    setDeptMessage(null);
    if (!values.departmentId) {
      setDeptMessage("Select a department to rename.");
      return;
    }
    const name = deptQuery.trim();
    if (!name) {
      setDeptMessage("Type the new department name in the search field.");
      return;
    }
    const result = await renameDepartment({
      departmentId: values.departmentId,
      name,
    });
    if (!result.ok) {
      setDeptMessage(result.message);
      return;
    }
    setDepartments((prev) =>
      prev
        .map((d) => (d.id === values.departmentId ? { ...d, name } : d))
        .sort((a, b) => a.name.localeCompare(b.name)),
    );
    setDeptQuery("");
    setDeptMessage(`Department renamed to “${name}”.`);
  }

  async function save() {
    setMessage(null);
    if (!values.fullName.trim()) {
      setMessage("Full name is required");
      return;
    }
    const major = Number(values.monthlySalaryMajor);
    const monthlySalaryMinor = Number.isFinite(major)
      ? Math.round(major * 100)
      : null;
    const payload: Record<string, unknown> = {
      fullName: values.fullName.trim(),
      email: values.email || null,
      phone: values.phone || null,
      employeeCode: values.employeeCode || null,
      brandIds: values.brandId ? [values.brandId] : [],
      departmentId: values.departmentId || null,
      designation: values.designation,
      hiredOn: values.hiredOn || null,
      shiftTimings: values.shiftTimings,
      status: values.status,
    };
    if (canManageSalary && monthlySalaryMinor !== null) {
      payload.monthlySalaryMinor = monthlySalaryMinor;
      payload.salaryCurrency = values.salaryCurrency || "USD";
    }
    const path =
      mode === "create"
        ? "/api/backend/admin/employees"
        : `/api/backend/admin/employees/${employeeId}`;
    const response = await fetch(path, {
      method: mode === "create" ? "POST" : "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });
    const body: unknown = await response.json().catch(() => null);
    if (!response.ok) {
      setMessage(readApiMessage(body, "Save failed"));
      return;
    }
    const id =
      body &&
      typeof body === "object" &&
      "employee" in body &&
      body.employee &&
      typeof body.employee === "object" &&
      "id" in body.employee &&
      typeof body.employee.id === "string"
        ? body.employee.id
        : employeeId;
    setMessage("Saved");
    startTransition(() => {
      if (mode === "create" && id) router.replace(`/admin/employees/${id}`);
      router.refresh();
    });
  }

  return (
    <div className={editorStyles.wrap}>
      {TEXT_FIELDS.map(([label, key]) => (
        <label key={key} className={editorStyles.label}>
          {label}
          <input
            className={editorStyles.input}
            type={key === "email" ? "email" : "text"}
            value={values[key]}
            onChange={(e) => update(key, e.target.value)}
          />
        </label>
      ))}
      <DepartmentField
        departments={departments}
        departmentId={values.departmentId}
        deptQuery={deptQuery}
        brandId={values.brandId}
        brands={brands}
        brandsError={brandsError}
        statusMessage={deptMessage}
        isBusy={isPending}
        onDepartmentIdChange={(value) => update("departmentId", value)}
        onDeptQueryChange={setDeptQuery}
        onBrandIdChange={(value) => update("brandId", value)}
        onAdd={() => void handleAddDepartment()}
        onRename={() => void handleRenameDepartment()}
      />
      <label className={editorStyles.label}>
        Joining date
        <input
          className={editorStyles.input}
          type="date"
          value={values.hiredOn}
          onChange={(e) => update("hiredOn", e.target.value)}
        />
      </label>
      {canManageSalary ? (
        <>
          <label className={editorStyles.label}>
            Monthly salary
            <input
              className={editorStyles.input}
              inputMode="decimal"
              value={values.monthlySalaryMajor}
              onChange={(e) => update("monthlySalaryMajor", e.target.value)}
            />
          </label>
          <label className={editorStyles.label}>
            Currency
            <input
              className={editorStyles.input}
              maxLength={3}
              value={values.salaryCurrency}
              onChange={(e) =>
                update("salaryCurrency", e.target.value.toUpperCase())
              }
            />
          </label>
        </>
      ) : null}
      <label className={editorStyles.label}>
        Employment status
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
      {message ? <p className={styles.muted}>{message}</p> : null}
      <button
        type="button"
        className={styles.button}
        disabled={isPending}
        onClick={() => void save()}
      >
        {mode === "create" ? "Create employee" : "Save changes"}
      </button>
    </div>
  );
}
