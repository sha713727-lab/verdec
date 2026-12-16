"use client";

import styles from "@/features/adminShell/ui/AdminShell.module.css";
import editorStyles from "@/features/adminCms/ui/InsightEditor.module.css";

type Department = { id: string; name: string; brandId?: string | null };

type DepartmentFieldProps = {
  departments: Department[];
  departmentId: string;
  deptQuery: string;
  brandId: string;
  brands: Array<{ id: string; name: string }>;
  brandsError: string | null;
  statusMessage: string | null;
  isBusy: boolean;
  onDepartmentIdChange: (value: string) => void;
  onDeptQueryChange: (value: string) => void;
  onBrandIdChange: (value: string) => void;
  onAdd: () => void;
  onRename: () => void;
};

export function DepartmentField({
  departments,
  departmentId,
  deptQuery,
  brandId,
  brands,
  brandsError,
  statusMessage,
  isBusy,
  onDepartmentIdChange,
  onDeptQueryChange,
  onBrandIdChange,
  onAdd,
  onRename,
}: DepartmentFieldProps) {
  const q = deptQuery.trim().toLowerCase();
  const forBrand = brandId
    ? departments.filter(
        (d) => !d.brandId || d.brandId === brandId,
      )
    : departments;
  const filtered = q
    ? forBrand.filter((d) => d.name.toLowerCase().includes(q))
    : forBrand;

  return (
    <>
      <label className={editorStyles.label}>
        Brand
        <select
          className={editorStyles.input}
          value={brandId}
          onChange={(e) => onBrandIdChange(e.target.value)}
        >
          <option value="">Select a Verdechgroup brand…</option>
          {brands.map((brand) => (
            <option key={brand.id} value={brand.id}>
              {brand.name}
            </option>
          ))}
        </select>
      </label>
      {brandsError ? (
        <p className={styles.error} role="alert">
          {brandsError}
        </p>
      ) : null}
      {brands.length === 0 && !brandsError ? (
        <p className={styles.muted}>
          No brands available yet. Add brands under Brands in the sidebar, then
          return here to assign one.
        </p>
      ) : (
        <p className={styles.muted}>
          Choose the Verdechgroup brand this employee and department belong to.
        </p>
      )}

      <label className={editorStyles.label}>
        Department search
        <input
          className={editorStyles.input}
          value={deptQuery}
          placeholder="Type a department name to add or rename"
          onChange={(e) => onDeptQueryChange(e.target.value)}
        />
      </label>
      <label className={editorStyles.label}>
        Department
        <select
          className={editorStyles.input}
          value={departmentId}
          onChange={(e) => onDepartmentIdChange(e.target.value)}
        >
          <option value="">Unassigned</option>
          {filtered.map((department) => (
            <option key={department.id} value={department.id}>
              {department.name}
            </option>
          ))}
        </select>
      </label>
      <p className={styles.muted}>
        Select a brand above, type a department name, then use Add department.
        To rename: select a department, type the new name, then Rename selected.
      </p>
      <div className={editorStyles.actions}>
        <button
          type="button"
          className={`${styles.button} ${styles.buttonGhost}`}
          disabled={isBusy}
          onClick={onAdd}
        >
          Add department
        </button>
        <button
          type="button"
          className={`${styles.button} ${styles.buttonGhost}`}
          disabled={isBusy}
          onClick={onRename}
        >
          Rename selected
        </button>
      </div>
      {statusMessage ? (
        <p className={styles.muted} role="status">
          {statusMessage}
        </p>
      ) : null}
    </>
  );
}
