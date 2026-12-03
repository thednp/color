/**
 * Converts a base-16 hexadecimal value into a base-10 integer.
 *
 * @param val - One or more hexadecimal digits.
 * @returns Base-10 integer value.
 */
const parseIntFromHex = (val: string): number => {
  return parseInt(val, 16);
};

export default parseIntFromHex;
