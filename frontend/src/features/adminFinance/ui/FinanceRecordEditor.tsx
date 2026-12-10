"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import styles from "@/features/adminShell/ui/AdminShell.module.css";
import editorStyles from "@/features/adminCms/ui/InsightEditor.module.css";

type FinanceRecordEditorProps = {
  title: string;
  endpoint: string;
  initialAmountMajor: string;
  initialCurrency: string;
  initialStatus?: string;
  buildPayload: (
    amount: string,
    currency: string,
    status: string,
  ) => Record<string, unknown>;
};

export function FinanceRecordEditor({
  title,
  endpoint,
  initialAmountMajor,
  initialCurrency,
  initialStatus = "paid",
  buildPayload,
}: FinanceRecordEditorProps) {
  const router = useRouter();
  const [amount, setAmount] = useState(initialAmountMajor);
  const [currency, setCurrency] = useState(initialCurrency);
  const [status, setStatus] = useState(initialStatus);
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  async function save() {
    setMessage(null);
    if (!amount.trim()) {
      setMessage("Invalid amount");
      return;
    }
    const response = await fetch(endpoint, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(buildPayload(amount, currency, status)),
    });
    if (!response.ok) {
      setMessage("Save failed");
      return;
    }
    setMessage("Saved");
    startTransition(() => router.refresh());
  }

  return (
    <div className={editorStyles.wrap}>
      <h2 className={styles.subtitle}>{title}</h2>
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
        Payment status
        <select
          className={editorStyles.input}
          value={status}
          onChange={(e) => setStatus(e.target.value)}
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
        onClick={() => void save()}
      >
        Save changes
      </button>
    </div>
  );
}
