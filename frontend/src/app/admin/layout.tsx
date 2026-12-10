import type { Metadata } from "next";

import "@/features/adminShell/model/adminTokens.css";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({
  children,
}: LayoutProps<"/admin">) {
  return children;
}
