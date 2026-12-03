/** Input-friendly RGBA values. */
export interface RGBALike {
  /** Red as a number in `[0, 255]` or a percentage. */
  r: number | string;
  /** Green as a number in `[0, 255]` or a percentage. */
  g: number | string;
  /** Blue as a number in `[0, 255]` or a percentage. */
  b: number | string;
  /** Alpha as a number in `[0, 1]` or a percentage. */
  a: number | string;
  /** Detected color format. */
  format: string;
  /** Whether parsing succeeded. */
  ok: boolean;
}
