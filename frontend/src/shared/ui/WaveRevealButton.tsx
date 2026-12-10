"use client";

import Link from "next/link";
import {
  type ButtonHTMLAttributes,
  type CSSProperties,
  type MouseEventHandler,
  type ReactNode,
} from "react";

import { WaveLayer } from "./WaveLayer";
import styles from "./WaveRevealButton.module.css";

export type WaveGeometry =
  | "button"
  | "secondary"
  | "aboutBtn"
  | "workCta"
  | "fab"
  | "menu"
  | "circle";

type CommonProps = {
  children: ReactNode;
  className?: string | undefined;
  geometry?: WaveGeometry;
  style?: CSSProperties | undefined;
  "aria-label"?: string | undefined;
  "aria-expanded"?: boolean | undefined;
  "aria-controls"?: string | undefined;
  "aria-disabled"?: boolean | undefined;
  disabled?: boolean | undefined;
  onClick?: MouseEventHandler<HTMLAnchorElement | HTMLButtonElement> | undefined;
};

type LinkWaveProps = CommonProps & {
  as?: "link";
  href: string;
  target?: never;
  rel?: never;
  type?: never;
};

type AnchorWaveProps = CommonProps & {
  as: "a";
  href: string;
  target?: string | undefined;
  rel?: string | undefined;
  type?: never;
};

type ButtonWaveProps = CommonProps & {
  as: "button";
  href?: never;
  target?: never;
  rel?: never;
  type?: ButtonHTMLAttributes<HTMLButtonElement>["type"];
};

export type WaveRevealButtonProps =
  | LinkWaveProps
  | AnchorWaveProps
  | ButtonWaveProps;

const geometryClass: Record<WaveGeometry, string> = {
  button: styles.geometryButton ?? "",
  secondary: `${styles.geometryButton ?? ""} ${styles.geometrySecondary ?? ""}`,
  aboutBtn: styles.geometryAboutBtn ?? "",
  workCta: styles.geometryWorkCta ?? "",
  fab: styles.geometryFab ?? "",
  menu: styles.geometryMenu ?? "",
  circle: styles.geometryCircle ?? "",
};

function buildClassName(
  geometry: WaveGeometry,
  className: string | undefined,
): string {
  return [styles.root, geometryClass[geometry], className]
    .filter(Boolean)
    .join(" ");
}

export function WaveRevealButton(props: WaveRevealButtonProps) {
  const geometry = props.geometry ?? "button";
  const className = buildClassName(geometry, props.className);
  const content = (
    <>
      <WaveLayer />
      <span className={styles.content}>{props.children}</span>
    </>
  );

  if (props.as === "button") {
    return (
      <button
        type={props.type ?? "button"}
        className={className}
        data-wave-scope="about"
        {...(props.style !== undefined ? { style: props.style } : {})}
        {...(props["aria-label"] !== undefined
          ? { "aria-label": props["aria-label"] }
          : {})}
        {...(props["aria-expanded"] !== undefined
          ? { "aria-expanded": props["aria-expanded"] }
          : {})}
        {...(props["aria-controls"] !== undefined
          ? { "aria-controls": props["aria-controls"] }
          : {})}
        {...(props["aria-disabled"] !== undefined
          ? { "aria-disabled": props["aria-disabled"] }
          : {})}
        {...(props.disabled !== undefined ? { disabled: props.disabled } : {})}
        {...(props.onClick !== undefined ? { onClick: props.onClick } : {})}
      >
        {content}
      </button>
    );
  }

  if (props.as === "a") {
    return (
      <a
        href={props.href}
        className={className}
        data-wave-scope="about"
        {...(props.style !== undefined ? { style: props.style } : {})}
        {...(props.target !== undefined ? { target: props.target } : {})}
        {...(props.rel !== undefined ? { rel: props.rel } : {})}
        {...(props["aria-label"] !== undefined
          ? { "aria-label": props["aria-label"] }
          : {})}
        {...(props["aria-disabled"] !== undefined
          ? { "aria-disabled": props["aria-disabled"] }
          : {})}
        {...(props.onClick !== undefined ? { onClick: props.onClick } : {})}
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      href={props.href}
      className={className}
      data-wave-scope="about"
      {...(props.style !== undefined ? { style: props.style } : {})}
      {...(props["aria-label"] !== undefined
        ? { "aria-label": props["aria-label"] }
        : {})}
      {...(props["aria-disabled"] !== undefined
        ? { "aria-disabled": props["aria-disabled"] }
        : {})}
      {...(props.onClick !== undefined ? { onClick: props.onClick } : {})}
    >
      {content}
    </Link>
  );
}
