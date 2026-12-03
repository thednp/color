/** An OKLab colour, with all values normalized to CSS Color 4 units. */
export interface OKLab {
  /** Perceived lightness in `[0, 1]`. */
  l: number;
  /** Green-red axis; CSS reference range is `[-0.4, 0.4]` for percentages. */
  a: number;
  /** Blue-yellow axis; CSS reference range is `[-0.4, 0.4]` for percentages. */
  b: number;
}
