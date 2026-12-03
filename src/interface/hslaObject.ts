import { HSLA } from "./hsla.ts";

/** A normalized HSLA result with parsing metadata. */
export default interface HSLAObject extends HSLA {
  /** Whether parsing succeeded. */
  ok: boolean;
  /** Detected color format. */
  format: string;
}
