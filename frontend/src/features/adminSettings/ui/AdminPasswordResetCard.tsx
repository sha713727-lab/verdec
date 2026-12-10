"use client";

import { useEffect, useState, type FormEvent } from "react";
import adminStyles from "@/features/adminShell/ui/AdminShell.module.css";
import {
  parseManagedUsers,
  readErrorMessage,
  validateNewPassword,
  type ManagedUser,
} from "@/features/adminSettings/model/securityApi";
import { PasswordField } from "./PasswordField";
import styles from "./SettingsSecurityPanel.module.css";

type Feedback = { kind: "error" | "success"; text: string } | null;

export function AdminPasswordResetCard() {
  const [users, setUsers] = useState<ManagedUser[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [userId, setUserId] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    async function loadUsers() {
      try {
        const response = await fetch("/api/backend/admin/settings/users", {
          signal: controller.signal,
        });
        if (!response.ok) {
          setLoadError(await readErrorMessage(response, "Could not load users."));
          return;
        }
        setUsers(parseManagedUsers(await response.json()));
      } catch {
        if (!controller.signal.aborted) {
          setLoadError("Could not load users.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }
    void loadUsers();
    return () => controller.abort();
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);
    if (!userId) {
      setFeedback({ kind: "error", text: "Select a user." });
      return;
    }
    const validationError = validateNewPassword(newPassword, confirmPassword);
    if (validationError) {
      setFeedback({ kind: "error", text: validationError });
      return;
    }
    setIsSubmitting(true);
    try {
      const response = await fetch(
        `/api/backend/admin/settings/users/${encodeURIComponent(userId)}/reset-password`,
        {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ newPassword }),
        },
      );
      if (!response.ok) {
        setFeedback({
          kind: "error",
          text: await readErrorMessage(response, "Password reset failed."),
        });
        return;
      }
      setNewPassword("");
      setConfirmPassword("");
      setFeedback({
        kind: "success",
        text: "Password reset. The user must change it at next sign-in.",
      });
    } catch {
      setFeedback({ kind: "error", text: "Password reset failed." });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className={adminStyles.card}>
      <h2 className={adminStyles.subtitle}>Administrator password reset</h2>
      {loadError ? (
        <p className={adminStyles.error} role="alert">
          {loadError}
        </p>
      ) : (
        <form className={styles.form} onSubmit={(e) => void handleSubmit(e)}>
          <label className={styles.label}>
            User
            <select
              className={styles.input}
              value={userId}
              disabled={isLoading}
              onChange={(event) => setUserId(event.target.value)}
            >
              <option value="">
                {isLoading ? "Loading users…" : "Select a user"}
              </option>
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.displayName} · {user.email}
                </option>
              ))}
            </select>
          </label>
          <PasswordField
            label="New password (12+ characters)"
            autoComplete="new-password"
            value={newPassword}
            onChange={setNewPassword}
          />
          <PasswordField
            label="Confirm new password"
            autoComplete="new-password"
            value={confirmPassword}
            onChange={setConfirmPassword}
          />
          {feedback ? (
            <p
              role={feedback.kind === "error" ? "alert" : "status"}
              className={
                feedback.kind === "error" ? adminStyles.error : styles.success
              }
            >
              {feedback.text}
            </p>
          ) : null}
          <div className={styles.actions}>
            <button
              type="submit"
              className={adminStyles.button}
              disabled={isSubmitting || isLoading}
            >
              {isSubmitting ? "Resetting…" : "Reset Password"}
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
