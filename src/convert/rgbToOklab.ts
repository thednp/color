import srgbToLinear from "./srgbToLinear.ts";
import type { OKLab } from "../interface/oklab.ts";

/**
 * Converts gamma-encoded normalized sRGB to OKLab.
 *
 * @param r - Red channel in `[0, 1]`.
 * @param g - Green channel in `[0, 1]`.
 * @param b - Blue channel in `[0, 1]`.
 * @returns OKLab values, with `l` in `[0, 1]`.
 *
 * @see https://bottosson.github.io/posts/oklab/
 * @see https://www.w3.org/TR/css-color-4/#color-conversion-code
 */
const rgbToOklab = (r: number, g: number, b: number): OKLab => {
  const linearR = srgbToLinear(r);
  const linearG = srgbToLinear(g);
  const linearB = srgbToLinear(b);

  const l = 0.4122214708 * linearR + 0.5363325363 * linearG + 0.0514459929 * linearB;
  const m = 0.2119034982 * linearR + 0.6806995451 * linearG + 0.1073969566 * linearB;
  const s = 0.0883024619 * linearR + 0.2817188376 * linearG + 0.6299787005 * linearB;

  const lRoot = Math.cbrt(l);
  const mRoot = Math.cbrt(m);
  const sRoot = Math.cbrt(s);

  return {
    l: 0.2104542553 * lRoot + 0.793617785 * mRoot - 0.0040720468 * sRoot,
    a: 1.9779984951 * lRoot - 2.428592205 * mRoot + 0.4505937099 * sRoot,
    b: 0.0259040371 * lRoot + 0.7827717662 * mRoot - 0.808675766 * sRoot,
  };
};

export default rgbToOklab;
