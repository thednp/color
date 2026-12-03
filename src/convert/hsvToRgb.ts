import { RGB } from "../interface/rgb.ts";

/**
 * Converts an HSV colour value to RGB.
 *
 * @param H - Hue in `[0, 1]`.
 * @param S - Saturation in `[0, 1]`.
 * @param V - Value, or brightness, in `[0, 1]`.
 * @returns Normalized RGB channels.
 */
const hsvToRgb = (H: number, S: number, V: number): RGB => {
  const h = H * 6;
  const s = S;
  const v = V;
  const i = Math.floor(h);
  const f = h - i;
  const p = v * (1 - s);
  const q = v * (1 - f * s);
  const t = v * (1 - (1 - f) * s);
  const mod = i % 6;
  let r: number;
  let g: number;
  let b: number;

  switch (mod) {
    case 0:
      r = v;
      g = t;
      b = p;
      break;
    case 1:
      r = q;
      g = v;
      b = p;
      break;
    case 2:
      r = p;
      g = v;
      b = t;
      break;
    case 3:
      r = p;
      g = q;
      b = v;
      break;
    case 4:
      r = t;
      g = p;
      b = v;
      break;
    default:
      r = v;
      g = p;
      b = q;
  }

  return { r, g, b };
};

export default hsvToRgb;
