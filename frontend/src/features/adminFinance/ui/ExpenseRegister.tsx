"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import { formatMinor } from "@/features/adminFinance/model/formatMoney";
import styles from "@/features/adminShell/ui/AdminShell.module.css";
import editorStyles from "@/features/adminCms/ui/InsightEditor.module.css";

type ExpenseRow = {
  id: string;
  brandName: string | null;
  categoryName: string | null;
  amountMinor: number;
  currency: string;
  spentOn: string;
  description: string;
  paymentStatus: string;
};

type ExpenseRegisterProps = {
  items: ExpenseRow[];
  brands: Array<{ id: string; name: string }>;
  categories: Array<{ id: string; name: string }>;
};

export function ExpenseRegister({
  items,
  brands,
  categories: initialCategories,
}: ExpenseRegisterProps) {
  const router = useRouter();
  const [categories, setCategories] = useState(initialCategories);
  const [brandId, setBrandId] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [newCategory, setNewCategory] = useState("");
  const [amount, setAmount] = useState("");
  const [currency, setCurrency] = useState("USD");
  const [spentOn, setSpentOn] = useState("");
  const [description, setDescription] = useState("");
  const [paymentStatus, setPaymentStatus] = useState("paid");
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  async function addCategory() {
    const name = newCategory.trim();
    if (!name) return;
    const response = await fetch(
      "/api/backend/admin/finance/expense-categories",
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name }),
      },
    );
    const body: unknown = await response.json().catch(() => null);
    if (!response.ok) {
      setMessage("Could not add category");
      return;
    }
    if (
      body &&
      typeof body === "object" &&
      "category" in body &&
      body.category &&
      typeof body.category === "object" &&
      "id" in body.category &&
      "name" in body.category
    ) {
      const category = body.category as { id: string; name: string };
      setCategories((prev) => [...prev, category]);
      setCategoryId(category.id);
      setNewCategory("");
    }
  }

  async function createExpense() {
    setMessage(null);
    if (!amount.trim() || !spentOn || !description.trim()) {
      setMessage("Description, amount and date are required");
      return;
    }
    const response = await fetch("/api/backend/admin/finance/expenses", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        brandId: brandId || null,
        categoryId: categoryId || null,
        amount,
        currency,
        spentOn,
        description,
        paymentStatus,
      }),
    });
    if (!response.ok) {
      setMessage("Could not add expense");
      return;
    }
    setAmount("");
    setDescription("");
    setMessage("Expense added");
    startTransition(() => router.refresh());
  }

  return (
    <div className={styles.stack}>
      <section className={styles.card}>
        <h2 className={styles.subtitle}>Add expense</h2>
        <label className={editorStyles.label}>
          Brand or Corporate Headquarters
          <select
            className={editorStyles.input}
            value={brandId}
            onChange={(e) => setBrandId(e.target.value)}
          >
            <option value="">Corporate Headquarters</option>
            {brands.map((brand) => (
              <option key={brand.id} value={brand.id}>
                {brand.name}
              </option>
            ))}
          </select>
        </label>
        <label className={editorStyles.label}>
          Category
          <select
            className={editorStyles.input}
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
          >
            <option value="">Uncategorized</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </label>
        <label className={editorStyles.label}>
          New category
          <input
            className={editorStyles.input}
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
          />
        </label>
        <button
          type="button"
          className={`${styles.button} ${styles.buttonGhost}`}
          onClick={() => void addCategory()}
        >
          Add category
        </button>
        <label className={editorStyles.label}>
          Amount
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
          Expense date
          <input
            className={editorStyles.input}
            type="date"
            value={spentOn}
            onChange={(e) => setSpentOn(e.target.value)}
          />
        </label>
        <label className={editorStyles.label}>
          Description
          <input
            className={editorStyles.input}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </label>
        <label className={editorStyles.label}>
          Status
          <select
            className={editorStyles.input}
            value={paymentStatus}
            onChange={(e) => setPaymentStatus(e.target.value)}
          >
            <option value="paid">Paid</option>
            <option value="unpaid">Unpaid</option>
          </select>
        </label>
        {message ? <p className={styles.muted}>{message}</p> : null}
        <button
          type="button"
          className={styles.button}
          disabled={isPending}
          onClick={() => void createExpense()}
        >
          Add expense
        </button>
      </section>
      <section className={styles.card}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Brand</th>
              <th>Category</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 ? (
              <tr>
                <td colSpan={6}>No expense records.</td>
              </tr>
            ) : (
              items.map((item) => (
                <tr key={item.id}>
                  <td>{item.brandName ?? "HQ"}</td>
                  <td>{item.categoryName ?? "—"}</td>
                  <td>{formatMinor(item.amountMinor, item.currency)}</td>
                  <td>{item.spentOn}</td>
                  <td>{item.paymentStatus}</td>
                  <td>
                    <Link href={`/admin/finance/expenses/${item.id}`}>Edit</Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </section>
    </div>
  );
}
