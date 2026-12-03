import { HWBA } from "./hwba.ts";

/** A normalized HWBA result with parsing metadata. */
export interface HWBAObject extends HWBA {
  /** Whether parsing succeeded. */
  ok: boolean;
  /** Detected color format. */
  format: string;
}
