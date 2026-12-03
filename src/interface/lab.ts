/** A CIE Lab colour, with L in `[0, 100]` and signed a/b axes. */
export interface Lab {
  /** CIE lightness in `[0, 100]`. */
  l: number;
  /** Green-red axis; CSS percentage reference range is `[-125, 125]`. */
  a: number;
  /** Blue-yellow axis; CSS percentage reference range is `[-125, 125]`. */
  b: number;
}
