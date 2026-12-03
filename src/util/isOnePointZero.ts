/**
 * Detects decimal `1` so it can be treated as `100%`.
 *
 * @param n - Numeric or string input.
 * @returns Whether the value is decimal one.
 *
 * @see http://stackoverflow.com/questions/7422072/javascript-how-to-detect-number-as-a-decimal-including-1-0
 */
const isOnePointZero = (n: string | number): boolean => {
  return `${n}`.includes(".") && parseFloat(n as string) === 1;
};

export default isOnePointZero;
