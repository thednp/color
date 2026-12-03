import { HSV } from "./hsv.ts";

/** An HSV colour with alpha, with all values normalized to `[0, 1]`. */
export interface HSVA extends HSV {
  /** Alpha in `[0, 1]`. */
  a: number;
}
