/** An OKLCH colour, with all values normalized to CSS Color 4 units. */
export interface OKLCH {
  /** Perceived lightness in `[0, 1]`. */
  l: number;
  /** Chroma; CSS percentage reference range is `[0, 0.4]`. */
  c: number;
  /** Hue angle in degrees in `[0, 360)`. */
  h: number;
}
