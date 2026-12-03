import pad2 from "../util/pad2.ts";
import roundPart from "../util/roundPart.ts";
import convertDecimalToHex from "./convertDecimalToHex.ts";

/**
 * Converts an RGBA color plus alpha transparency to hexadecimal.
 *
 * @param r - Red channel in `[0, 255]`.
 * @param g - Green channel in `[0, 255]`.
 * @param b - Blue channel in `[0, 255]`.
 * @param a - Alpha in `[0, 1]`.
 * @param allow4Char - Allow 4-digit shorthand when all digit pairs repeat.
 * @returns 4, 6, or 8 hexadecimal digits without a leading `#`.
 */
const rgbaToHex = (r: number, g: number, b: number, a: number, allow4Char?: boolean): string => {
  const hex = [
    pad2(roundPart(r).toString(16)),
    pad2(roundPart(g).toString(16)),
    pad2(roundPart(b).toString(16)),
    pad2(convertDecimalToHex(a)),
  ];

  // Return a 4 character hex if possible
  if (
    allow4Char &&
    hex[0].charAt(0) === hex[0].charAt(1) &&
    hex[1].charAt(0) === hex[1].charAt(1) &&
    hex[2].charAt(0) === hex[2].charAt(1) &&
    hex[3].charAt(0) === hex[3].charAt(1)
  ) {
    return hex[0].charAt(0) + hex[1].charAt(0) + hex[2].charAt(0) + hex[3].charAt(0);
  }
  return hex.join("");
};

export default rgbaToHex;
