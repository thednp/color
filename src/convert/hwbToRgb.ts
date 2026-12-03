import hslToRgb from "./hslToRgb.ts";
import type { RGB } from "../interface/rgb.ts";

/**
 * Returns an RGB colour object from an HWB colour.
 *
 * @param H - Hue in `[0, 1]`.
 * @param W - Whiteness in `[0, 1]`.
 * @param B - Blackness in `[0, 1]`.
 * @returns Normalized RGB channels.
 *
 * @link https://www.w3.org/TR/css-color-4/#hwb-to-rgb
 * @link http://alvyray.com/Papers/CG/hwb2rgb.htm
 */
const hwbToRgb = (H: number, W: number, B: number): RGB => {
  if (W + B >= 1) {
    const gray = W / (W + B);
    return { r: gray, g: gray, b: gray };
  }
  const { r: sourceR, g: sourceG, b: sourceB } = hslToRgb(H, 1, 0.5);
  const range = 1 - W - B;

  return {
    r: sourceR * range + W,
    g: sourceG * range + W,
    b: sourceB * range + W,
  };
};

export default hwbToRgb;
