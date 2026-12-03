import linearToSrgb from "./linearToSrgb.ts";
import clamp01 from "../util/clamp01.ts";
import type { OKLab } from "../interface/oklab.ts";
import type { RGB } from "../interface/rgb.ts";

/**
 * Converts OKLab to gamma-encoded normalized sRGB. Values outside the sRGB
 * gamut are clamped to the nearest sRGB boundary.
 *
 * @param color - OKLab values, with `l` in `[0, 1]`.
 * @returns Clamped, gamma-encoded normalized RGB channels.
 *
 * @see https://bottosson.github.io/posts/oklab/
 * @see https://www.w3.org/TR/css-color-4/#color-conversion-code
 */
const oklabToRgb = ({ l, a, b }: OKLab): RGB => {
  const lRoot = l + 0.3963377774 * a + 0.2158037573 * b;
  const mRoot = l - 0.1055613458 * a - 0.0638541728 * b;
  const sRoot = l - 0.0894841775 * a - 1.291485548 * b;

  const L = lRoot ** 3;
  const M = mRoot ** 3;
  const S = sRoot ** 3;

  return {
    r: clamp01(linearToSrgb(4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S)),
    g: clamp01(linearToSrgb(-1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S)),
    b: clamp01(linearToSrgb(-0.0041960863 * L - 0.7034186147 * M + 1.707614701 * S)),
  };
};

export default oklabToRgb;
