import "server-only";

import { backendJson } from "@/shared/server/backendFetch";

export type AdminSessionUser = {
  id: string;
  email: string;
  displayName: string;
  permissions: string[];
  brandIds: string[];
  isOwner: boolean;
};

export async function getAdminSession(): Promise<AdminSessionUser | null> {
  const result = await backendJson<{ user: AdminSessionUser }>(
    "/api/v1/auth/me",
  );
  if (!result.ok) {
    return null;
  }
  return result.data.user;
}
