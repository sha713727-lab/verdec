import type { Metadata } from "next";

import { initialFontVariables } from "@/shared/config/fonts";
import { siteConfig } from "@/shared/config/site";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={initialFontVariables}>
      <body>{children}</body>
    </html>
  );
}
