import type { CSSProperties } from "react";

export type CssCustomProperties = CSSProperties &
  Record<`--${string}`, string | number>;
