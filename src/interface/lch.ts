/** A CIE LCH colour, with L in `[0, 100]`, chroma, and hue degrees. */
export interface LCH {
  /** CIE lightness in `[0, 100]`. */
  l: number;
  /** Chroma; CSS percentage reference range is `[0, 150]`. */
  c: number;
  /** Hue angle in degrees in `[0, 360)`. */
  h: number;
}
