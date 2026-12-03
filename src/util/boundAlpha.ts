/**
 * Returns a valid alpha value in `[0, 1]`; invalid values become `1`.
 *
 * @param a - Numeric or CSS alpha value.
 * @returns Alpha in `[0, 1]`.
 */
const boundAlpha = (a: string | number): number => {
  let na = parseFloat(a as string);

  if (Number.isNaN(na) || na < 0 || na > 1) {
    na = 1;
  }

  return na;
};

export default boundAlpha;
