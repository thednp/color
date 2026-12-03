import parseIntFromHex from "./parseIntFromHex.ts";

/**
 * Converts a hexadecimal channel value to a normalized decimal value.
 *
 * @param h - Two hexadecimal digits.
 * @returns Normalized channel value in `[0, 1]`.
 */
const convertHexToDecimal = (h: string): number => {
  return parseIntFromHex(h) / 255;
};
export default convertHexToDecimal;
