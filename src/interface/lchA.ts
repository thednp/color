import { LCH } from "./lch.ts";

/** A CIE LCH colour with alpha. */
export interface LCHA extends LCH {
  /** Alpha in `[0, 1]`. */
  alpha: number;
}
