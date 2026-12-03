/** Input-friendly CIE LCH values with alpha. */
export interface LCHALike {
  l: number | string;
  c: number | string;
  h: number | string;
  alpha: number | string;
  format: string;
  ok: boolean;
}
