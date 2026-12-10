"use client";

import { useState, type FormEvent } from "react";
import adminStyles from "@/features/adminShell/ui/AdminShell.module.css";
import {
  readErrorMessage,
  validateNewPassword,
} from "@/features/adminSettings/model/securityApi";
import { PasswordField } from "./PasswordField";
import styles from "./SettingsSecurityPanel.module.css";

type Feedback = { kind: "error" | "success"; text: string } | null;

export function ChangePasswordCard() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);
    if (!currentPassword) {
      setFeedback({ kind: "error", text: "Enter your current password." });
      return;
    }
    const validationError = validateNewPassword(newPassword, confirmPassword);
    if (validationError) {
      setFeedback({ kind: "error", text: validationError });
      return;
    }
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/backend/auth/password-change", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      if (!response.ok) {
        setFeedback({
          kind: "error",
          text: await readErrorMessage(response, "Password update failed."),
        });
        return;
      }
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setFeedback({ kind: "success", text: "Password updated." });
    } catch {
      setFeedback({ kind: "error", text: "Password update failed." });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className={adminStyles.card}>
      <h2 className={adminStyles.subtitle}>Change password</h2>
      <form className={styles.form} onSubmit={(e) => void handleSubmit(e)}>
        <PasswordField
          label="Current password"
          autoComplete="current-password"
          value={currentPassword}
          onChange={setCurrentPassword}
        />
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
            disabled={isSubmitting}
          >
            {isSubmitting ? "Updating…" : "Update Password"}
          </button>
        </div>
      </form>
    </section>
  );
}
