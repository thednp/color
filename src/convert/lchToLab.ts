import type { LCH } from "../interface/lch.ts";
import type { Lab } from "../interface/lab.ts";

/**
 * Converts CIE LCH to CIE Lab.
 *
 * @param color - CIE LCH values, with hue in degrees.
 * @returns CIE Lab values, with `l` in `[0, 100]`.
 *
 * @see https://www.w3.org/TR/css-color-4/#lch-to-lab
 */
const lchToLab = ({ l, c, h }: LCH): Lab => {
  const angle = (h * Math.PI) / 180;

  return {
    l,
    a: c * Math.cos(angle),
    b: c * Math.sin(angle),
  };
};

export default lchToLab;
