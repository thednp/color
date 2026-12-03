import type { OKLCH } from "../interface/oklch.ts";
import type { OKLab } from "../interface/oklab.ts";

/**
 * Converts OKLCH to OKLab.
 *
 * @param color - OKLCH values, with hue in degrees.
 * @returns OKLab values, with `l` in `[0, 1]`.
 *
 * @see https://www.w3.org/TR/css-color-4/#lch-to-lab
 */
const oklchToOklab = ({ l, c, h }: OKLCH): OKLab => {
  const angle = (h * Math.PI) / 180;

  return {
    l,
    a: c * Math.cos(angle),
    b: c * Math.sin(angle),
  };
};

export default oklchToOklab;
