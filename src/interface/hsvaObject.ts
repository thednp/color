import { HSVA } from "./hsva.ts";

/** A normalized HSVA result with parsing metadata. */
export interface HSVAObject extends HSVA {
  /** Whether parsing succeeded. */
  ok: boolean;
  /** Detected color format. */
  format: string;
}
