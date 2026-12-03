import type { OKLab } from "../interface/oklab.ts";
import type { OKLCH } from "../interface/oklch.ts";

/** OKLCH epsilon below which hue is powerless. */
const HUE_EPSILON = 0.000004;

/**
 * Converts OKLab to OKLCH. A powerless hue is normalized to `0`.
 *
 * @param color - OKLab values, with `l` in `[0, 1]`.
 * @returns OKLCH values, with hue in degrees.
 *
 * @see https://www.w3.org/TR/css-color-4/#lab-to-lch
 */
const oklabToOklch = ({ l, a, b }: OKLab): OKLCH => {
  const c = Math.sqrt(a * a + b * b);
  let h = (Math.atan2(b, a) * 180) / Math.PI;

  if (h < 0) h += 360;
  if (c <= HUE_EPSILON) h = 0;

  return { l, c, h };
};

export default oklabToOklch;
