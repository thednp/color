/** An HSV colour, with all values normalized to `[0, 1]`. */
export interface HSV {
  /** Hue in `[0, 1]`, where `1` represents 360 degrees. */
  h: number;
  /** Saturation in `[0, 1]`. */
  s: number;
  /** Value, or brightness, in `[0, 1]`. */
  v: number;
}
