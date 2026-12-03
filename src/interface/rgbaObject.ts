import { RGBA } from "./rgba.ts";

/** A normalized RGBA result with parsing metadata. */
export interface RGBAObject extends RGBA {
  /** Whether parsing succeeded. */
  ok: boolean;
  /** Detected color format. */
  format: string;
}
