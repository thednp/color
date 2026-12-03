import { Lab } from "./lab.ts";

/** A CIE Lab colour with alpha. */
export interface LabA extends Lab {
  /** Alpha in `[0, 1]`. */
  alpha: number;
}
