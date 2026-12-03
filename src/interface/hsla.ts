import { HSL } from "./hsl.ts";

/** An HSL colour with alpha, with all values normalized to `[0, 1]`. */
export interface HSLA extends HSL {
  /** Alpha in `[0, 1]`. */
  a: number;
}
