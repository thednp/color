/** Input-friendly HSLA values. */
export interface HSLALike {
  /** Hue as a number in `[0, 360]`, a percentage, or a CSS angle. */
  h: number | string;
  /** Saturation as a number in `[0, 100]` or a percentage. */
  s: number | string;
  /** Lightness as a number in `[0, 100]` or a percentage. */
  l: number | string;
  /** Alpha as a number in `[0, 1]` or a percentage. */
  a: number | string;
  /** Detected color format. */
  format: string;
  /** Whether parsing succeeded. */
  ok: boolean;
}
