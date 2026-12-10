import { Suspense } from "react";

import { AdminAuthenticatedShell } from "@/features/adminShell/ui/AdminAuthenticatedShell";
import { AdminShellFallback } from "@/features/adminShell/ui/AdminShellFallback";

/** Auth + Backend reads are request-time; allow this segment to block. */
export const instant = false;

export default function AdminConsoleLayout({
  children,
}: LayoutProps<"/admin">) {
  return (
    <Suspense fallback={<AdminShellFallback />}>
      <AdminAuthenticatedShell>{children}</AdminAuthenticatedShell>
    </Suspense>
  );
}
