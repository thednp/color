/** Input-friendly HWBA values. */
export interface HWBALike {
  /** Hue as a number in `[0, 360]`, a percentage, or a CSS angle. */
  h: number | string;
  /** Whiteness as a number in `[0, 100]` or a percentage. */
  w: number | string;
  /** Blackness as a number in `[0, 100]` or a percentage. */
  b: number | string;
  /** Alpha as a number in `[0, 1]` or a percentage. */
  a: number | string;
  /** Detected color format. */
  format: string;
  /** Whether parsing succeeded. */
  ok: boolean;
}
