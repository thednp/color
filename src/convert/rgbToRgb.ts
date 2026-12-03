import bound01 from "../util/bound01.ts";
import type { RGB } from "../interface/rgb.ts";

/**
 * Normalizes and bounds RGB input values.
 *
 * @param r - Red value in `[0, 255]` or percentage syntax.
 * @param g - Green value in `[0, 255]` or percentage syntax.
 * @param b - Blue value in `[0, 255]` or percentage syntax.
 * @returns RGB channels in `[0, 1]`.
 */
const rgbToRgb = (r: number, g: number, b: number): RGB => {
  return {
    r: bound01(r, 255),
    g: bound01(g, 255),
    b: bound01(b, 255),
  };
};

export default rgbToRgb;
