import type { HSV } from "../interface/hsv.ts";
import type { HSVA } from "../interface/hsva.ts";

/**
 * Converts an RGB colour value to HSV.
 *
 * @param r - Red channel in `[0, 1]`.
 * @param g - Green channel in `[0, 1]`.
 * @param b - Blue channel in `[0, 1]`.
 * @returns HSV values in `[0, 1]`.
 */
const rgbToHsv = (r: number, g: number, b: number): HSV => {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  const v = max;
  const d = max - min;
  const s = max === 0 ? 0 : d / max;
  if (max === min) {
    h = 0; // achromatic
  } else if (r === max) {
    h = (g - b) / d + (g < b ? 6 : 0);
    h /= 6;
  } else if (g === max) {
    h = (b - r) / d + 2;
    h /= 6;
  } else {
    h = (r - g) / d + 4;
    h /= 6;
  }
  return { h, s, v };
};

/**
 * Converts an RGB colour value to HSVA without an intermediate object.
 *
 * @param r - Red channel in `[0, 1]`.
 * @param g - Green channel in `[0, 1]`.
 * @param b - Blue channel in `[0, 1]`.
 * @param a - Alpha in `[0, 1]`.
 * @returns HSV and alpha values in `[0, 1]`.
 */
export const rgbToHsva = (r: number, g: number, b: number, a: number): HSVA => {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  const v = max;
  const d = max - min;
  const s = max === 0 ? 0 : d / max;
  if (max === min) {
    h = 0;
  } else if (r === max) {
    h = (g - b) / d + (g < b ? 6 : 0);
    h /= 6;
  } else if (g === max) {
    h = (b - r) / d + 2;
    h /= 6;
  } else {
    h = (r - g) / d + 4;
    h /= 6;
  }
  return { h, s, v, a };
};

export default rgbToHsv;
