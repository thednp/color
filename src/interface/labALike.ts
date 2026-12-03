/** Input-friendly CIE Lab values with alpha. */
export interface LabALike {
  l: number | string;
  a: number | string;
  b: number | string;
  alpha: number | string;
  format: string;
  ok: boolean;
}
