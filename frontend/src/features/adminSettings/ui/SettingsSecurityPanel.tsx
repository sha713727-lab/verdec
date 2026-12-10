"use client";

import { useEffect, useState } from "react";

import styles from "@/features/adminShell/ui/AdminShell.module.css";
import { parseIsOwner } from "@/features/adminSettings/model/securityApi";
import { ActiveSessionsCard } from "./ActiveSessionsCard";
import { AdminPasswordResetCard } from "./AdminPasswordResetCard";
import { ChangePasswordCard } from "./ChangePasswordCard";
import panelStyles from "./SettingsSecurityPanel.module.css";

export function SettingsSecurityPanel() {
  const [canResetPasswords, setCanResetPasswords] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    async function loadMe() {
      try {
        const response = await fetch("/api/backend/auth/me", {
          signal: controller.signal,
        });
        if (!response.ok) return;
        const body: unknown = await response.json();
        const isOwner = parseIsOwner(body);
        const permissions =
          body &&
          typeof body === "object" &&
          "user" in body &&
          body.user &&
          typeof body.user === "object" &&
          "permissions" in body.user &&
          Array.isArray(body.user.permissions)
            ? body.user.permissions
            : [];
        setCanResetPasswords(
          isOwner || permissions.includes("settings.security"),
        );
      } catch {
        // Keep reset card hidden when auth probe fails.
      }
    }
    void loadMe();
    return () => controller.abort();
  }, []);

  return (
    <div className={styles.stack}>
      <p className={`${styles.muted} ${panelStyles.notice}`}>
        Internal security settings. Changes do not affect the public website.
      </p>
      <ChangePasswordCard />
      {canResetPasswords ? <AdminPasswordResetCard /> : null}
      <ActiveSessionsCard />
    </div>
  );
}
