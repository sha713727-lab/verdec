export const MIN_PASSWORD_LENGTH = 12;

export type ManagedUser = {
  id: string;
  email: string;
  displayName: string;
};

export type ActiveSession = {
  id: string;
  createdAt: string;
  expiresAt: string;
  ip: string | null;
  userAgent: string | null;
  isCurrent: boolean;
};

export function validateNewPassword(
  next: string,
  confirm: string,
): string | null {
  if (next.length < MIN_PASSWORD_LENGTH) {
    return `New password must be at least ${MIN_PASSWORD_LENGTH} characters.`;
  }
  if (next !== confirm) {
    return "New password and confirmation do not match.";
  }
  return null;
}

export async function readErrorMessage(
  response: Response,
  fallback: string,
): Promise<string> {
  const body: unknown = await response.json().catch(() => null);
  if (
    isRecord(body) &&
    isRecord(body.error) &&
    typeof body.error.message === "string"
  ) {
    return body.error.message;
  }
  return fallback;
}

export function parseIsOwner(body: unknown): boolean {
  return (
    isRecord(body) && isRecord(body.user) && body.user.isOwner === true
  );
}

export function parseManagedUsers(body: unknown): ManagedUser[] {
  if (!isRecord(body) || !Array.isArray(body.items)) {
    return [];
  }
  const users: ManagedUser[] = [];
  for (const item of body.items as unknown[]) {
    if (
      isRecord(item) &&
      typeof item.id === "string" &&
      typeof item.email === "string"
    ) {
      users.push({
        id: item.id,
        email: item.email,
        displayName:
          typeof item.display_name === "string" ? item.display_name : item.email,
      });
    }
  }
  return users;
}

export function parseActiveSessions(body: unknown): ActiveSession[] {
  if (!isRecord(body) || !Array.isArray(body.items)) {
    return [];
  }
  const sessions: ActiveSession[] = [];
  for (const item of body.items as unknown[]) {
    if (
      isRecord(item) &&
      typeof item.id === "string" &&
      typeof item.created_at === "string" &&
      typeof item.expires_at === "string"
    ) {
      sessions.push({
        id: item.id,
        createdAt: item.created_at,
        expiresAt: item.expires_at,
        ip: typeof item.ip === "string" ? item.ip : null,
        userAgent: typeof item.user_agent === "string" ? item.user_agent : null,
        isCurrent: item.isCurrent === true,
      });
    }
  }
  return sessions;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}
