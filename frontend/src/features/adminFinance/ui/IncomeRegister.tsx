"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import { formatMinor } from "@/features/adminFinance/model/formatMoney";
import styles from "@/features/adminShell/ui/AdminShell.module.css";
import editorStyles from "@/features/adminCms/ui/InsightEditor.module.css";

type IncomeRow = {
  id: string;
  brandId: string | null;
  brandName: string | null;
  amountMinor: number;
  currency: string;
  sourceDescription: string;
  receivedOn: string;
  remarks: string;
};

type IncomeRegisterProps = {
  items: IncomeRow[];
  brands: Array<{ id: string; name: string }>;
};

export function IncomeRegister({ items, brands }: IncomeRegisterProps) {
  const router = useRouter();
  const [brandId, setBrandId] = useState("");
  const [amount, setAmount] = useState("");
  const [currency, setCurrency] = useState("USD");
  const [source, setSource] = useState("");
  const [receivedOn, setReceivedOn] = useState("");
  const [remarks, setRemarks] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  async function createIncome() {
    setMessage(null);
    if (!amount.trim() || !receivedOn) {
      setMessage("Amount and received date are required");
      return;
    }
    const response = await fetch("/api/backend/admin/finance/income", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        brandId: brandId || null,
        amount,
        currency,
        sourceDescription: source,
        receivedOn,
        remarks,
      }),
    });
    if (!response.ok) {
      setMessage("Could not add income");
      return;
    }
    setAmount("");
    setSource("");
    setRemarks("");
    setMessage("Income added");
    startTransition(() => router.refresh());
  }

  return (
    <div className={styles.stack}>
      <section className={styles.card}>
        <h2 className={styles.subtitle}>Add income</h2>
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
          Source / description
          <input
            className={editorStyles.input}
            value={source}
            onChange={(e) => setSource(e.target.value)}
          />
        </label>
        <label className={editorStyles.label}>
          Received date
          <input
            className={editorStyles.input}
            type="date"
            value={receivedOn}
            onChange={(e) => setReceivedOn(e.target.value)}
          />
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
          onClick={() => void createIncome()}
        >
          Add income
        </button>
      </section>
      <section className={styles.card}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Brand</th>
              <th>Amount</th>
              <th>Source</th>
              <th>Received</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 ? (
              <tr>
                <td colSpan={5}>No income records.</td>
              </tr>
            ) : (
              items.map((item) => (
                <tr key={item.id}>
                  <td>{item.brandName ?? "—"}</td>
                  <td>{formatMinor(item.amountMinor, item.currency)}</td>
                  <td>{item.sourceDescription || "—"}</td>
                  <td>{item.receivedOn}</td>
                  <td>
                    <Link href={`/admin/finance/income/${item.id}`}>Edit</Link>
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
