/** An HWB colour, with all values normalized to `[0, 1]`. */
export interface HWB {
  /** Hue in `[0, 1]`, where `1` represents 360 degrees. */
  h: number;
  /** Whiteness in `[0, 1]`. */
  w: number;
  /** Blackness in `[0, 1]`. */
  b: number;
}
