import { OKLab } from "./oklab.ts";

/** An OKLab colour with alpha. */
export interface OKLabA extends OKLab {
  /** Alpha in `[0, 1]`. */
  alpha: number;
}
