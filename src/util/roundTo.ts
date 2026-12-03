/**
 * Rounds a number to a fixed number of decimal places, retaining numeric
 * trailing-zero omission in string output.
 *
 * @param value - Numeric value.
 * @param decimals - Decimal places, defaults to `5`.
 * @returns Rounded numeric value.
 */
const roundTo = (value: number, decimals = 5): number => {
  const factor = 10 ** decimals;
  return Math.round((value + Number.EPSILON) * factor) / factor;
};

export default roundTo;
