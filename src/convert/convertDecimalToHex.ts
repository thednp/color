import roundPart from "../util/roundPart.ts";

/**
 * Converts a normalized decimal channel value to hexadecimal.
 *
 * @param d - Normalized channel value in `[0, 1]`.
 * @returns Two-digit hexadecimal channel value.
 */
const convertDecimalToHex = (d: number): string => {
  return roundPart(d * 255).toString(16);
};

export default convertDecimalToHex;
