/** An HSL colour, with all values normalized to `[0, 1]`. */
export interface HSL {
  /** Hue in `[0, 1]`, where `1` represents 360 degrees. */
  h: number;
  /** Saturation in `[0, 1]`. */
  s: number;
  /** Lightness in `[0, 1]`. */
  l: number;
}
