import type { Lab } from "../interface/lab.ts";
import type { LCH } from "../interface/lch.ts";

/** CIE LCH epsilon below which hue is powerless. */
const HUE_EPSILON = 0.0015;

/**
 * Converts CIE Lab to CIE LCH. A powerless hue is normalized to `0`.
 *
 * @param color - CIE Lab values, with `l` in `[0, 100]`.
 * @returns CIE LCH values, with hue in degrees.
 *
 * @see https://www.w3.org/TR/css-color-4/#lab-to-lch
 */
const labToLch = ({ l, a, b }: Lab): LCH => {
  const c = Math.sqrt(a * a + b * b);
  let h = (Math.atan2(b, a) * 180) / Math.PI;

  if (h < 0) h += 360;
  if (c <= HUE_EPSILON) return { l, c: 0, h: 0 };

  return { l, c, h };
};

export default labToLch;
