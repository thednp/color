/**
 * Checks whether an input is a CSS percentage string.
 *
 * @param n - Numeric or string input.
 * @returns Whether the input is a percentage string.
 */
const isPercentage = (n: string | number): n is string => {
  return typeof n === "string" && n.includes("%");
};

export default isPercentage;
