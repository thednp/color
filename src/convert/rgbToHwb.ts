import { HWB } from "../interface/hwb.ts";
import { HWBA } from "../interface/hwba.ts";

/**
 * Returns an HWB colour object from an RGB colour object.
 *
 * @param r - Red channel in `[0, 1]`.
 * @param g - Green channel in `[0, 1]`.
 * @param b - Blue channel in `[0, 1]`.
 * @returns HWB values in `[0, 1]`.
 *
 * @link https://www.w3.org/TR/css-color-4/#hwb-to-rgb
 * @link http://alvyray.com/Papers/CG/hwb2rgb.htm
 */
const rgbToHwb = (r: number, g: number, b: number): HWB => {
  let f = 0;
  let i = 0;
  const whiteness = Math.min(r, g, b);
  const max = Math.max(r, g, b);
  const black = 1 - max;

  if (max === whiteness) return { h: 0, w: whiteness, b: black };
  if (r === whiteness) {
    f = g - b;
    i = 3;
  } else if (g === whiteness) {
    f = b - r;
    i = 5;
  } else {
    f = r - g;
    i = 1;
  }

  const h = (i - f / (max - whiteness)) / 6;
  return {
    h: h === 1 ? 0 : h,
    w: whiteness,
    b: black,
  };
};

/**
 * Returns an HWBA colour object from an RGB colour object without an
 * intermediate object.
 *
 * @param r - Red channel in `[0, 1]`.
 * @param g - Green channel in `[0, 1]`.
 * @param b - Blue channel in `[0, 1]`.
 * @param a - Alpha in `[0, 1]`.
 * @returns HWB and alpha values in `[0, 1]`.
 *
 * @link https://www.w3.org/TR/css-color-4/#hwb-to-rgb
 * @link http://alvyray.com/Papers/CG/hwb2rgb.htm
 */
export const rgbToHwba = (r: number, g: number, b: number, a: number): HWBA => {
  let f = 0;
  let i = 0;
  const whiteness = Math.min(r, g, b);
  const max = Math.max(r, g, b);
  const black = 1 - max;

  if (max === whiteness) return { h: 0, w: whiteness, b: black, a };
  if (r === whiteness) {
    f = g - b;
    i = 3;
  } else if (g === whiteness) {
    f = b - r;
    i = 5;
  } else {
    f = r - g;
    i = 1;
  }

  const h = (i - f / (max - whiteness)) / 6;
  return {
    h: h === 1 ? 0 : h,
    w: whiteness,
    b: black,
    a,
  };
};

export default rgbToHwb;
