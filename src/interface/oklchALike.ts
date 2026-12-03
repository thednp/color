/** Input-friendly OKLCH values with alpha. */
export interface OKLCHALike {
  l: number | string;
  c: number | string;
  h: number | string;
  alpha: number | string;
  format: string;
  ok: boolean;
}
