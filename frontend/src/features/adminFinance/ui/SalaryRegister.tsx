"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState, useTransition } from "react";

import { formatMinor } from "@/features/adminFinance/model/formatMoney";
import styles from "@/features/adminShell/ui/AdminShell.module.css";
import editorStyles from "@/features/adminCms/ui/InsightEditor.module.css";

type SalaryRow = {
  id: string;
  employeeId: string;
  employeeName: string;
  brandName: string | null;
  departmentName: string | null;
  year: number;
  month: number;
  amountMinor: number;
  currency: string;
  paymentStatus: string;
};

type EmployeeOption = {
  id: string;
  fullName: string;
  monthlySalaryMinor: number | null;
  salaryCurrency: string;
  primaryBrandId: string | null;
};

type SalaryRegisterProps = {
  items: SalaryRow[];
  employees: EmployeeOption[];
  brands: Array<{ id: string; name: string }>;
  departments: Array<{ id: string; name: string }>;
};

export function SalaryRegister({
  items,
  employees,
  brands,
  departments,
}: SalaryRegisterProps) {
  const router = useRouter();
  const [employeeId, setEmployeeId] = useState("");
  const [month, setMonth] = useState(String(new Date().getMonth() + 1));
  const [year, setYear] = useState(String(new Date().getFullYear()));
  const [amount, setAmount] = useState("");
  const [currency, setCurrency] = useState("USD");
  const [brandId, setBrandId] = useState("");
  const [paymentStatus, setPaymentStatus] = useState("unpaid");
  const [remarks, setRemarks] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [filterEmployee, setFilterEmployee] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterBrand, setFilterBrand] = useState("");
  const [filterDepartment, setFilterDepartment] = useState("");
  const [isPending, startTransition] = useTransition();

  function onEmployeeChange(id: string) {
    setEmployeeId(id);
    const employee = employees.find((item) => item.id === id);
    if (!employee) return;
    if (employee.monthlySalaryMinor !== null) {
      setAmount((employee.monthlySalaryMinor / 100).toFixed(2));
    }
    setCurrency(employee.salaryCurrency);
    if (employee.primaryBrandId) setBrandId(employee.primaryBrandId);
  }

  async function createSalary() {
    setMessage(null);
    if (!employeeId) {
      setMessage("Employee is required");
      return;
    }
    const response = await fetch("/api/backend/admin/finance/salaries", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        employeeId,
        month: Number(month),
        year: Number(year),
        amount: amount || undefined,
        currency,
        brandId: brandId || null,
        paymentStatus,
        remarks,
      }),
    });
    if (!response.ok) {
      setMessage("Could not add salary (duplicate month?)");
      return;
    }
    setRemarks("");
    setMessage("Salary recorded");
    startTransition(() => router.refresh());
  }

  const filtered = useMemo(() => {
    return items.filter((item) => {
      if (filterEmployee && item.employeeId !== filterEmployee) return false;
      if (filterStatus && item.paymentStatus !== filterStatus) return false;
      if (filterBrand && (item.brandName || "") !== filterBrand) return false;
      if (
        filterDepartment &&
        (item.departmentName || "") !== filterDepartment
      ) {
        return false;
      }
      return true;
    });
  }, [items, filterEmployee, filterStatus, filterBrand, filterDepartment]);

  return (
    <div className={styles.stack}>
      <section className={styles.card}>
        <h2 className={styles.subtitle}>Add salary</h2>
        <label className={editorStyles.label}>
          Employee
          <select
            className={editorStyles.input}
            value={employeeId}
            onChange={(e) => onEmployeeChange(e.target.value)}
          >
            <option value="">Select employee</option>
            {employees.map((employee) => (
              <option key={employee.id} value={employee.id}>
                {employee.fullName}
              </option>
            ))}
          </select>
        </label>
        <label className={editorStyles.label}>
          Month
          <input
            className={editorStyles.input}
            value={month}
            onChange={(e) => setMonth(e.target.value)}
          />
        </label>
        <label className={editorStyles.label}>
          Year
          <input
            className={editorStyles.input}
            value={year}
            onChange={(e) => setYear(e.target.value)}
          />
        </label>
        <label className={editorStyles.label}>
          Salary amount
          <input
            className={editorStyles.input}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </label>
        <label className={editorStyles.label}>
          Currency
          <input
            className={editorStyles.input}
            maxLength={3}
            value={currency}
            onChange={(e) => setCurrency(e.target.value.toUpperCase())}
          />
        </label>
        <label className={editorStyles.label}>
          Brand
          <select
            className={editorStyles.input}
            value={brandId}
            onChange={(e) => setBrandId(e.target.value)}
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
          Status
          <select
            className={editorStyles.input}
            value={paymentStatus}
            onChange={(e) => setPaymentStatus(e.target.value)}
          >
            <option value="unpaid">Unpaid</option>
            <option value="paid">Paid</option>
          </select>
        </label>
        <label className={editorStyles.label}>
          Remarks
          <input
            className={editorStyles.input}
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
          />
        </label>
        {message ? <p className={styles.muted}>{message}</p> : null}
        <button
          type="button"
          className={styles.button}
          disabled={isPending}
          onClick={() => void createSalary()}
        >
          Add salary
        </button>
      </section>
      <section className={styles.card}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          <select
            value={filterEmployee}
            onChange={(e) => setFilterEmployee(e.target.value)}
          >
            <option value="">All employees</option>
            {employees.map((employee) => (
              <option key={employee.id} value={employee.id}>
                {employee.fullName}
              </option>
            ))}
          </select>
          <select
            value={filterBrand}
            onChange={(e) => setFilterBrand(e.target.value)}
          >
            <option value="">All brands</option>
            {brands.map((brand) => (
              <option key={brand.id} value={brand.name}>
                {brand.name}
              </option>
            ))}
          </select>
          <select
            value={filterDepartment}
            onChange={(e) => setFilterDepartment(e.target.value)}
          >
            <option value="">All departments</option>
            {departments.map((department) => (
              <option key={department.id} value={department.name}>
                {department.name}
              </option>
            ))}
          </select>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="">Paid or unpaid</option>
            <option value="paid">Paid</option>
            <option value="unpaid">Unpaid</option>
          </select>
        </div>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Employee</th>
              <th>Brand</th>
              <th>Department</th>
              <th>Month</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => (
              <tr key={item.id}>
                <td>{item.employeeName}</td>
                <td>{item.brandName ?? "—"}</td>
                <td>{item.departmentName ?? "—"}</td>
                <td>
                  {item.year}-{String(item.month).padStart(2, "0")}
                </td>
                <td>{formatMinor(item.amountMinor, item.currency)}</td>
                <td>{item.paymentStatus}</td>
                <td>
                  <Link href={`/admin/finance/salaries/${item.id}`}>Edit</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
