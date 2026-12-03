import hueToRgb from "./hueToRgb.ts";
import type { RGB } from "../interface/rgb.ts";

/**
 * Converts an HSL colour value to RGB.
 *
 * @param h - Hue in `[0, 1]`.
 * @param s - Saturation in `[0, 1]`.
 * @param l - Lightness in `[0, 1]`.
 * @returns Normalized RGB channels.
 */
const hslToRgb = (h: number, s: number, l: number): RGB => {
  let r = 0;
  let g = 0;
  let b = 0;

  if (s === 0) {
    // achromatic
    g = l;
    b = l;
    r = l;
  } else {
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hueToRgb(p, q, h + 1 / 3);
    g = hueToRgb(p, q, h);
    b = hueToRgb(p, q, h - 1 / 3);
  }

  return { r, g, b };
};

export default hslToRgb;
