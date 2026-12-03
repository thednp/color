import { OKLCH } from "./oklch.ts";

/** An OKLCH colour with alpha. */
export interface OKLCHA extends OKLCH {
  /** Alpha in `[0, 1]`. */
  alpha: number;
}
