import Link from "next/link";
import type { ReactNode } from "react";

const LINK_PATTERN = /\[([^\]]+)\]\(([^)\s]+)\)/g;

export function renderInlineMarkdown(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let cursor = 0;

  for (const match of text.matchAll(LINK_PATTERN)) {
    const [raw, label, href] = match;
    const start = match.index;
    if (label === undefined || href === undefined) {
      continue;
    }
    if (start > cursor) {
      nodes.push(text.slice(cursor, start));
    }
    if (href.startsWith("/")) {
      nodes.push(
        <Link key={start} href={href}>
          {label}
        </Link>,
      );
    } else if (href.startsWith("https://")) {
      nodes.push(
        <a key={start} href={href} rel="noopener noreferrer">
          {label}
        </a>,
      );
    } else {
      nodes.push(raw);
    }
    cursor = start + raw.length;
  }

  if (cursor < text.length) {
    nodes.push(text.slice(cursor));
  }
  return nodes;
}
