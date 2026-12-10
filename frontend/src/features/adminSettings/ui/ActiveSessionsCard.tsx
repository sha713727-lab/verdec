"use client";

import { useEffect, useState } from "react";
import adminStyles from "@/features/adminShell/ui/AdminShell.module.css";
import {
  parseActiveSessions,
  readErrorMessage,
  type ActiveSession,
} from "@/features/adminSettings/model/securityApi";
import styles from "./SettingsSecurityPanel.module.css";

export function ActiveSessionsCard() {
  const [sessions, setSessions] = useState<ActiveSession[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isBusy, setIsBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    async function loadSessions() {
      try {
        const response = await fetch("/api/backend/auth/sessions", {
          signal: controller.signal,
        });
        if (!response.ok) {
          setError(
            await readErrorMessage(response, "Could not load sessions."),
          );
          return;
        }
        setSessions(parseActiveSessions(await response.json()));
        setError(null);
      } catch {
        if (!controller.signal.aborted) {
          setError("Could not load sessions.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }
    void loadSessions();
    return () => controller.abort();
  }, [reloadCount]);

  async function runAction(path: string, method: "DELETE" | "POST") {
    setIsBusy(true);
    setError(null);
    try {
      const response = await fetch(path, { method });
      if (!response.ok) {
        setError(await readErrorMessage(response, "Session action failed."));
        return;
      }
      setReloadCount((count) => count + 1);
    } catch {
      setError("Session action failed.");
    } finally {
      setIsBusy(false);
    }
  }

  const hasOthers = sessions.some((session) => !session.isCurrent);

  return (
    <section className={adminStyles.card}>
      <h2 className={adminStyles.subtitle}>Active sessions</h2>
      {error ? (
        <p className={adminStyles.error} role="alert">
          {error}
        </p>
      ) : null}
      {isLoading ? (
        <p className={adminStyles.muted}>Loading sessions…</p>
      ) : sessions.length === 0 && !error ? (
        <p className={adminStyles.muted}>No active sessions.</p>
      ) : (
        <ul className={styles.sessionList}>
          {sessions.map((session) => (
            <li key={session.id} className={styles.sessionItem}>
              <div className={styles.sessionMeta}>
                <span>
                  {session.userAgent ?? "Unknown device"}
                  {session.isCurrent ? (
                    <span className={styles.badge}>Current</span>
                  ) : null}
                </span>
                <span className={adminStyles.muted}>
                  {session.ip ?? "Unknown IP"} · Signed in{" "}
                  {new Date(session.createdAt).toLocaleString()} · Expires{" "}
                  {new Date(session.expiresAt).toLocaleString()}
                </span>
              </div>
              {session.isCurrent ? null : (
                <button
                  type="button"
                  className={`${adminStyles.button} ${adminStyles.buttonGhost}`}
                  disabled={isBusy}
                  onClick={() =>
                    void runAction(
                      `/api/backend/auth/sessions/${encodeURIComponent(session.id)}`,
                      "DELETE",
                    )
                  }
                >
                  Revoke
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
      <div className={styles.actions}>
        <button
          type="button"
          className={adminStyles.button}
          disabled={isBusy || isLoading || !hasOthers}
          onClick={() =>
            void runAction("/api/backend/auth/sessions/revoke-others", "POST")
          }
        >
          Logout from all other devices
        </button>
      </div>
    </section>
  );
}
