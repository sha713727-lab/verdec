"use client";

import { useState } from "react";
import adminStyles from "@/features/adminShell/ui/AdminShell.module.css";
import styles from "./SettingsSecurityPanel.module.css";

type PasswordFieldProps = {
  label: string;
  value: string;
  autoComplete: "current-password" | "new-password";
  onChange: (value: string) => void;
};

export function PasswordField({
  label,
  value,
  autoComplete,
  onChange,
}: PasswordFieldProps) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <label className={styles.label}>
      {label}
      <span className={styles.inputRow}>
        <input
          className={styles.input}
          type={isVisible ? "text" : "password"}
          autoComplete={autoComplete}
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
        <button
          type="button"
          className={`${adminStyles.button} ${adminStyles.buttonGhost}`}
          aria-pressed={isVisible}
          onClick={() => setIsVisible((previous) => !previous)}
        >
          {isVisible ? "Hide" : "Show"}
        </button>
      </span>
    </label>
  );
}
