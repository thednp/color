import { RGB } from "./rgb.ts";

/** An RGB colour with alpha, with all values normalized to `[0, 1]`. */
export interface RGBA extends RGB {
  /** Alpha in `[0, 1]`. */
  a: number;
}
