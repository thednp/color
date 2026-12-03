/** Input-friendly HSVA values. */
export interface HSVALike {
  /** Hue as a number in `[0, 360]`, a percentage, or a CSS angle. */
  h: number | string;
  /** Saturation as a number in `[0, 100]` or a percentage. */
  s: number | string;
  /** Value, or brightness, as a number in `[0, 100]` or a percentage. */
  v: number | string;
  /** Alpha as a number in `[0, 1]` or a percentage. */
  a: number | string;
  /** Detected color format. */
  format: string;
  /** Whether parsing succeeded. */
  ok: boolean;
}
