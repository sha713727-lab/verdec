"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import styles from "./AdminShell.module.css";

type AdminTopbarProps = {
  email?: string;
};

export function AdminTopbar({ email }: AdminTopbarProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [isPending, startTransition] = useTransition();

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    startTransition(() => {
      router.replace("/admin/login");
      router.refresh();
    });
  }

  return (
    <header className={styles.topbar}>
      <form
        className={styles.search}
        style={{ display: "contents" }}
        onSubmit={(event) => {
          event.preventDefault();
          if (query.trim().length >= 2) {
            router.push(`/admin?q=${encodeURIComponent(query.trim())}`);
          }
        }}
      >
        <input
          className={styles.search}
          type="search"
          name="q"
          placeholder="Search clients, projects, leads…"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-label="Admin search"
        />
      </form>
      <div className={styles.topActions}>
        <span>{email ?? "Signed in"}</span>
        <button
          type="button"
          className={`${styles.button} ${styles.buttonGhost}`}
          onClick={() => void handleLogout()}
          disabled={isPending}
        >
          Log out
        </button>
      </div>
    </header>
  );
}
