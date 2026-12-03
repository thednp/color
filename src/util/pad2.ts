/**
 * Forces a hexadecimal value to contain two characters.
 *
 * @param c - String representation of a hexadecimal value.
 * @returns Padded hexadecimal string.
 */
const pad2 = (c: string): string => {
  return c.length === 1 ? `0${c}` : String(c);
};

export default pad2;
