import { HWB } from "./hwb.ts";

/** An HWB colour with alpha, with all values normalized to `[0, 1]`. */
export interface HWBA extends HWB {
  /** Alpha in `[0, 1]`. */
  a: number;
}
